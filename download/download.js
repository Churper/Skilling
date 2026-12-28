// Runs only on the download page. The host serves immutable, numbered folders.
// This public fingerprint is independent of the Windows update site.
const fingerprint = "F77E2E41ABB7E45EA8DABD844AE3FD442F97137FCA85C4581D4A5A854A9EB8FD";
const origin = "https://updates.slimeville.online/windows/x64/";
const button = document.getElementById("download");
const statusLine = document.getElementById("status");
const guide = document.getElementById("verify");
function showGuide() {
  if (location.hash === "#verify") guide.open = true;
}
window.addEventListener("hashchange", showGuide);
document.querySelectorAll('a[href="#verify"]').forEach(link => {
  link.addEventListener("click", () => { guide.open = true; });
});
showGuide();

const decode = bytes => new TextDecoder("utf-8", {fatal:true}).decode(bytes);
const unbase64 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
async function hash(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}
async function get(file, limit) {
  const response = await fetch(origin + file, {
    cache:"no-store", credentials:"omit", redirect:"error", referrerPolicy:"no-referrer",
    signal:AbortSignal.timeout(limit > 65536 ? 60000 : 12000)
  });
  if (!response.ok || Number(response.headers.get("content-length")) > limit) throw Error("File unavailable");
  const bytes = await response.arrayBuffer();
  if (!bytes.byteLength || bytes.byteLength > limit) throw Error("Unexpected file size");
  return bytes;
}
function save(name, bytes) {
  const link = document.createElement("a");
  link.download = name;
  link.href = URL.createObjectURL(new Blob([bytes], {type:"application/octet-stream"}));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
async function loadRelease() {
  const [manifest, manifestSig] = await Promise.all([get("latest.txt", 8192), get("latest.sig", 2048)]);
  const [format, number, archive] = decode(manifest).split("\n");
  if (format !== "Slimeville-Windows-x64-v1" || !/^[1-9]\d{0,9}$/.test(number)) throw Error("Invalid version");
  const path = number + "/";
  const [data, signature] = await Promise.all([get(path+"receipt.json", 8192),get(path+"receipt.sig", 2048)]);
  const receipt = JSON.parse(decode(data));
  const spki = unbase64(receipt.key);
  if (await hash(spki) !== fingerprint) throw Error("Unrecognized signing key");
  const algorithm = {name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"};
  const key = await crypto.subtle.importKey("spki",spki,algorithm,false,["verify"]);
  const verify = (sig, message) => crypto.subtle.verify(algorithm,key,unbase64(decode(sig)),message);
  const {build, installer, installerBytes, source, windowsSignature, sourceUrl} = receipt;
  if (!await verify(signature,data) || !await verify(manifestSig,manifest) ||
      build !== Number(number) || receipt.archive !== archive ||
      ![archive,installer,source].every(digest => /^[A-F0-9]{64}$/.test(digest)) ||
      !Number.isSafeInteger(installerBytes) || installerBytes <= 0 || installerBytes > 4194304 ||
      !["unsigned","authenticode"].includes(windowsSignature)) throw Error("Unverified release");

  const portable = document.getElementById("portable");
  const hasPortable = Number.isSafeInteger(receipt.portableBytes) && receipt.portableBytes > 0 &&
    receipt.portableBytes <= 4194304 && /^[A-F0-9]{64}$/.test(receipt.launcher);
  const label = "Windows x64 · Build " + number + " · " +
    (hasPortable ? "Automatic updates" : (installerBytes/1048576).toFixed(1) + " MB · MSI");
  function bindFile(element, name, digest) {
    if (element.tagName === "A") element.href = origin + path + name;
    element.addEventListener("click", async event => {
      event.preventDefault();
      if (button.disabled) return;
      button.disabled = portable.disabled = true;
      statusLine.textContent = "Checking " + name + "…";
      try {
        const bytes = await get(path + name, 4194304);
        if (await hash(bytes) !== digest) throw Error("File check failed");
        save(name, bytes);
        statusLine.textContent = label;
      } catch {
        statusLine.textContent = "Couldn’t verify the file. Try again later.";
      } finally { button.disabled = portable.disabled = false; }
    });
  }
  bindFile(button,"Slimeville.msi",installer);
  if (hasPortable) {
    bindFile(portable,"Slimeville-Portable.exe",receipt.launcher);
    portable.hidden = document.getElementById("portable-help").hidden = false;
  }
  bindFile(document.getElementById("zip"),"Slimeville-source.zip",source);
  const code = document.getElementById("source");
  const pinnedSource = typeof sourceUrl === "string" &&
    /^https:\/\/github\.com\/Churper\/Slimeville-Client\/tree\/[0-9a-f]{40}$/.test(sourceUrl);
  if (pinnedSource || hasPortable) {
    const repository = "https://github.com/Churper/Slimeville-Client";
    const snapshot = document.getElementById("release-source");
    snapshot.href = pinnedSource ? sourceUrl : repository + "/tree/windows-v" + number;
    snapshot.textContent = "Build " + number + " on GitHub";
    snapshot.hidden = false;
    code.href = repository;
    code.querySelector("span").textContent = "Source on GitHub";
  } else {
    bindFile(code,"Slimeville-source.zip",source);
  }
  for (const [id, name, bytes] of [["receipt","receipt.json",data],["signature","receipt.sig",signature]]) {
    const link = document.getElementById(id);
    link.href = origin + path + name;
    link.addEventListener("click", e => { e.preventDefault(); save(name,bytes); });
  }
  document.getElementById("warning").hidden = windowsSignature !== "unsigned";
  const hashes = document.getElementById("hashes");
  hashes.textContent = "Public key SHA-256 " + fingerprint + "\nInstaller SHA-256 " + installer;
  if (hasPortable) hashes.textContent += "\nPortable SHA-256 " + receipt.launcher;
  hashes.style.whiteSpace = "pre-line";
  hashes.hidden = code.hidden = document.getElementById("files").hidden = button.disabled = false;
  statusLine.textContent = label;
}
loadRelease().catch(() => {
  statusLine.textContent = "Windows download unavailable. You can still play in your browser.";
});
