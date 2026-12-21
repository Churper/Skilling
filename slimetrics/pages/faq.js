export function renderFAQ($page) {
  $page.innerHTML = `
    <div class="shell">
      <h1 class="st-page-title">FAQ</h1>
      <div class="st-card">
        <div class="st-card-body" style="line-height:1.65">
          <h2>What is Slimetrics?</h2>
          <p>Public XP tracker for <a href="https://slimeville.online/">Slimeville Online</a>. Snapshots player stats over time so you can see gains, hiscores, and personal records.</p>

          <h2>How are snapshots taken?</h2>
          <p>Opening a profile or Loot Log leaves XP history unchanged. Slimetrics checks for new players and XP changes every 10 minutes. Automatic snapshots are at least three hours apart. Use <strong>Update Now</strong> to request a snapshot once the last one is 10 minutes old.</p>

          <h2>How do I share my Loot Log?</h2>
          <p>Open <strong>Loot Log</strong> on your profile, choose a source and item filter, then select <strong>Copy link</strong>. The link opens the same filters. The <a href="#loot">rankings</a> count each unique item once.</p>

          <h2>What's a "Sapling"?</h2>
          <p>An account created on or after <strong>March 23, 2026</strong>, when the game was reset. Older accounts are <strong>Legacy</strong>. Hiscores and Records can be filtered by either group.</p>

          <h2>My graphs are empty / only one data point.</h2>
          <p>One snapshot gives you a single point. To see a change in XP, try a longer period or wait for another snapshot after gaining XP.</p>

          <h2>Can I export my data?</h2>
          <p>Slimetrics has no export button. You can share a profile or Loot Log by sending its link.</p>
        </div>
      </div>
    </div>`;
}
