// ============================================================
//  PIXEL BOSSES — 64×64 sprites, drawn procedurally on canvas
//  Style: OSRS-ish, but with a bit more pixel headroom.
// ============================================================

const W = 64, H = 64;

// ---- low-level helpers --------------------------------------
const px = (ctx, x, y, c) => { ctx.fillStyle = c; ctx.fillRect(x|0, y|0, 1, 1); };
const rect = (ctx, x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x|0, y|0, w|0, h|0); };
const disc = (ctx, cx, cy, r, c) => {
  ctx.fillStyle = c;
  for (let y = -r; y <= r; y++)
    for (let x = -r; x <= r; x++)
      if (x*x + y*y <= r*r) ctx.fillRect((cx+x)|0, (cy+y)|0, 1, 1);
};
const ellipse = (ctx, cx, cy, rx, ry, c) => {
  ctx.fillStyle = c;
  for (let y = -ry; y <= ry; y++)
    for (let x = -rx; x <= rx; x++)
      if ((x*x)/(rx*rx) + (y*y)/(ry*ry) <= 1) ctx.fillRect((cx+x)|0, (cy+y)|0, 1, 1);
};
const line = (ctx, x0, y0, x1, y1, c) => {
  let x = x0|0, y = y0|0;
  const X1 = x1|0, Y1 = y1|0;
  const dx = Math.abs(X1-x), dy = Math.abs(Y1-y);
  const sx = x < X1 ? 1 : -1, sy = y < Y1 ? 1 : -1;
  let err = dx-dy;
  ctx.fillStyle = c;
  for (let i = 0; i < 200; i++) {
    ctx.fillRect(x, y, 1, 1);
    if (x === X1 && y === Y1) break;
    const e2 = 2*err;
    if (e2 > -dy) { err -= dy; x += sx; }
    if (e2 < dx) { err += dx; y += sy; }
  }
};
const lineW = (ctx, x0, y0, x1, y1, c, w=2) => {
  // thick line by drawing parallel lines
  for (let i = 0; i < w; i++) {
    line(ctx, x0, y0+i, x1, y1+i, c);
    line(ctx, x0+i, y0, x1+i, y1, c);
  }
};
const floorShadow = (ctx) => ellipse(ctx, 32, 61, 19, 2, 'rgba(0,0,0,0.45)');

// Bosses share a 64px grid. Keep coordinates in flat x,y pairs so each
// polygon needs no temporary point arrays. The scanline crosses pixel centers.
function pixelBrush(ctx, ink) {
  const edges = [];
  function paint(color, xy) {
    let top = xy[1], bottom = xy[1];
    for (let i = 3; i < xy.length; i += 2) {
      top = Math.min(top, xy[i]);
      bottom = Math.max(bottom, xy[i]);
    }
    ctx.fillStyle = color;
    for (let y = top; y < bottom; y++) {
      const scan = y + 0.5;
      edges.length = 0;
      for (let i = 0, j = xy.length - 2; i < xy.length; j = i, i += 2) {
        const y1 = xy[j + 1], y2 = xy[i + 1];
        if ((y1 <= scan) === (y2 <= scan)) continue;
        edges.push(xy[j] + (scan - y1) * (xy[i] - xy[j]) / (y2 - y1));
      }
      // A single span can run either way. Canvas accepts negative widths.
      if (edges.length > 2) edges.sort((a, b) => a - b);
      for (let i = 0; i < edges.length; i += 2) {
        const x = Math.ceil(edges[i] - 0.5);
        ctx.fillRect(x, y, Math.ceil(edges[i + 1] - 0.5) - x, 1);
      }
    }
  }
  function stroke(color, xy) {
    for (let i = 2; i < xy.length; i += 2) {
      line(ctx, xy[i - 2], xy[i - 1], xy[i], xy[i + 1], color);
    }
  }
  return {
    fill(color, ...xy) { paint(color, xy); },
    path(color, ...xy) { stroke(color, xy); },
    edge(color, ...xy) {
      paint(color, xy);
      stroke(ink, xy);
      line(ctx, xy[xy.length - 2], xy[xy.length - 1], xy[0], xy[1], ink);
    },
  };
}

function drawCrocodile(ctx) {
  const ink='#17243e', deep='#2c4067', shade='#405d8d', blue='#5679ab', light='#729acb', glint='#9cc4e1';
  const steel='#728298', silver='#abbac7', pale='#dce6df', ivory='#fff5db', throat='#51273e', gum='#ae5065';
  const { fill } = pixelBrush(ctx);
  ellipse(ctx,32,58,26,3,'rgba(0,0,0,0.42)');

  // Swept tail and the bent hind leg behind the near shoulder.
  fill(ink,41,30,49,32,55,36,59,34,62,28,63,35,61,41,55,45,45,45);
  fill(shade,47,33,55,38,60,35,62,31,60,40,55,43,47,43);
  line(ctx,54,38,59,36,light);
  line(ctx,59,36,61,32,light);
  fill(ink,42,38,55,40,60,46,60,51,56,54,49,52,46,45);
  fill(shade,48,40,54,41,58,46,59,50,56,52,50,51);
  fill(deep,48,43,56,47,53,49,58,50,56,52,49,51);

  fill(light,54,43,58,46,58,48,56,46);
  fill(silver,54,50,56,50,54,53);fill(silver,57,49,59,50,57,52);

  // Far arm, with the claw tips visible below the jaw.
  fill(ink,18,25,28,29,23,41,19,52,12,55,2,56,4,51,9,47,11,34);
  fill(shade,18,27,25,31,21,40,17,51,11,53,5,53,11,47,13,34);
  fill(blue,14,33,20,29,17,39,15,47,17,50,7,51,11,46,13,35);
  fill(deep,20,34,22,36,17,50,10,53,14,48);
  line(ctx,13,35,11,45,light);
  fill(ink,9,25,20,28,14,35);
  fill(steel,11,27,18,28,14,33);fill(silver,11,27,18,28,14,30);
  for (const x of [4,8,12]) fill(pale,x+1,51,x+4,51,x-1,55);

  // The boss has alternating pale and dark bands down the breast.
  fill(ink,17,24,34,14,44,19,52,28,56,38,50,48,44,52,32,49,22,42,17,32);
  fill(blue,18,25,34,16,43,20,51,29,53,37,46,47,36,47,24,42,19,34);
  fill(shade,32,20,43,22,52,31,52,41,43,47,36,34);
  fill(silver,19,30,30,34,43,33,43,49,34,48,24,41);
  fill(pale,19,30,29,33,39,33,36,38,27,37,22,35);
  fill(deep,22,35,28,38,42,38,41,43,31,42,25,40);
  fill(steel,25,40,31,42,43,42,42,46,33,45);
  for (const [x,y] of [[41,21],[52,31]]) {
    fill(ink,x-2,y,x+4,y-5,x+5,y+4);
    fill(silver,x-1,y,x+3,y-3,x+4,y+2);
  }

  // Braced foreleg. A broad silver spike sticks out from the shoulder.
  fill(ink,38,29,46,25,53,30,56,39,53,54,55,59,50,58,47,61,42,59,37,61,33,59,29,60,32,55,40,51,42,40);
  fill(shade,39,30,46,27,52,31,54,39,51,53,53,56,45,58,33,58,36,55,42,52,44,40);
  fill(blue,40,30,46,27,50,33,50,40,47,52,51,55,41,56,34,57,42,52,44,40);
  fill(light,40,31,43,29,46,35,46,46,43,51,44,40);
  fill(deep,50,40,54,37,51,53,47,52);
  fill(light,43,52,47,52,50,54,41,54);
  fill(ink,36,24,42,20,55,23,47,33);
  fill(steel,38,24,43,22,53,24,47,31);
  fill(silver,38,24,43,22,53,24,45,27);
  line(ctx,41,22,49,23,pale);
  for (const [x,y] of [[33,56],[38,57],[43,57],[48,56]]) {
    fill(ink,x,y-1,x+4,y-2,x+3,y+2,x-2,y+5);
    fill(ivory,x,y,x+3,y-1,x-1,y+4);
  }

  // Raised muzzle and projecting lower jaw, teeth staggered along the gum.
  fill(ink,3,13,28,14,37,20,34,28,28,32,17,29,6,27,3,24,5,21);
  fill(throat,5,14,23,16,32,20,30,27,12,25,6,23);
  fill(gum,5,21,15,20,27,24,30,22,32,26,25,27,6,24);
  fill(light,5,23,15,24,23,26,31,27,28,30,17,27,7,26);
  fill(shade,6,25,16,26,29,29,27,31,15,28);
  for (const [x,y] of [[9,23],[16,24],[22,25]]) {
    fill(pale,x,y,x+2,y-4,x+3,y);
    px(ctx,x+2,y-4,ivory);
  }
  fill(ink,2,10,5,6,12,6,15,8,20,7,23,3,28,3,31,6,36,5,40,9,40,17,43,22,38,26,31,25,24,21,16,18,7,17,3,15);
  fill(blue,3,10,6,7,11,7,15,9,22,8,24,5,28,5,32,8,36,7,39,10,38,17,41,21,38,24,31,23,24,19,15,16,6,15);
  fill(light,4,10,6,7,11,7,15,9,23,8,19,12,10,11,6,12);
  fill(shade,4,13,11,12,17,14,24,13,31,17,38,16,40,21,33,21,23,18,15,16,6,15);
  fill(deep,5,13,11,14,17,13,27,17,31,21,24,18,15,16,6,15);
  fill(gum,4,15,11,16,16,15,26,18,33,23,30,24,22,19,13,17,6,17);
  for (const [x,y,h] of [[5,16,6],[12,16,4],[18,17,6],[24,19,4],[29,22,5]]) {
    fill(ivory,x,y,x+4,y,x+1,y+h);
    px(ctx,x+1,y+h-1,pale);
  }
  rect(ctx,6,9,4,2,deep);rect(ctx,7,9,2,1,ink);
  rect(ctx,7,7,4,1,glint);line(ctx,15,9,20,9,glint);
  line(ctx,5,23,13,24,glint);

  // Angular brow over the near eye and a row of cheek scales.
  fill(ink,24,10,31,7,36,8,35,14,32,17,28,16);
  fill('#0b182c',26,11,34,9,34,14,31,16,28,15);
  fill(light,22,9,24,5,28,5,30,7,37,7,36,9,30,10,25,12);
  line(ctx,26,10,34,7,glint);
  rect(ctx,28,11,5,3,'#89d8f2');rect(ctx,30,11,2,4,ink);
  rect(ctx,28,11,3,2,'#fff');px(ctx,32,14,light);
  for (const [x,y] of [[33,18],[36,16],[36,20],[21,12],[47,39],[50,37]]) {
    rect(ctx,x,y,2,1,light);px(ctx,x+1,y+1,deep);
  }
}

function drawDragon(ctx) {
  const ink='#361d36', wine='#7f2844', rose='#bc3c55', red='#ea525e', coral='#ff7770', lit='#ffab89';
  const web='#744366', dusk='#512e53', plum='#98557d', violet='#b64fbc', lilac='#f18cdc';
  const ochre='#bd7043', honey='#efa657', gold='#ffce74', butter='#ffea9a', ivory='#fff5d2';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,29,60,18,2,'rgba(28,11,24,0.36)');

  // Far wing folds behind the crown. The raised wing opens in three scallops.
  edge(dusk,1,3,6,3,11,5,16,10,19,16,22,29,12,22,8,21,4,23,5,18,4,14,1,12,3,8);
  fill(web,3,4,9,6,15,13,3,11,4,8);
  fill(web,3,13,9,12,14,15,7,17,5,20,5,16);
  path(rose,2,12,6,10,11,10,17,15);
  path(rose,6,20,9,16,14,14);
  fill(red,2,4,6,4,11,6,16,11,20,21,16,20,12,11,8,7);
  path(coral,3,4,7,4,11,6,15,10);
  path(lit,4,4,6,4);
  edge(dusk,28,40,35,30,40,17,45,10,51,6,57,4,62,4,60,8,59,12,60,18,
    56,19,53,22,51,28,47,25,44,24,41,25,36,32,33,41);
  fill(web,36,32,42,17,49,10,60,6,58,11,59,17,53,20,50,26,46,23,41,24);
  fill(plum,48,11,56,7,60,6,57,10,58,14,54,11);
  fill(plum,44,16,48,13,54,14,58,17,52,17,50,20);
  fill(plum,41,22,44,18,48,21,50,25,45,22);
  path(dusk,44,13,51,13,57,15,59,17);
  path(rose,44,12,51,12,56,14,59,17);
  path(red,46,11,51,11,55,13);
  path(dusk,41,17,46,21,50,27);
  path(rose,41,16,46,19,50,26);
  path(red,42,16,45,17,48,21);
  fill(rose,30,38,36,29,41,17,47,10,54,6,62,5,54,9,49,12,44,18,36,33,33,40);
  fill(red,32,36,37,26,41,17,46,10,52,6,61,5,52,8,46,13,41,20,36,31);
  path(coral,38,25,41,17,46,10,51,7,57,5,61,5);
  path(lit,47,10,51,7,54,6);

  // Hooked tail and tucked feet.
  edge(wine,34,44,43,43,49,41,52,38,51,35,47,32,53,32,57,34,59,38,59,42,56,47,50,50,43,52,34,52);
  fill(rose,36,45,46,43,52,39,53,36,49,33,54,33,58,37,58,42,54,47,48,50,36,51);
  fill(red,39,45,46,43,51,41,54,37,51,33,55,34,57,37,57,41,53,45,47,48,39,49);
  path(coral,42,44,47,43,52,40,54,37,52,34);
  edge(wine,16,49,24,50,25,58,24,60,19,60,17,56);
  fill(rose,17,51,23,53,24,58,19,58);
  edge(wine,30,51,39,47,39,58,37,60,33,60,31,58);
  fill(red,32,53,38,51,38,58,33,58);
  for(const x of [19,22,33,36]) {
    rect(ctx,x,58,2,2,ivory);
    px(ctx,x,58,gold);
  }

  // A round gold bib, lit above the hip.
  edge(rose,14,32,29,30,37,36,41,42,42,48,40,52,36,55,26,56,20,54,16,50,14,44);
  fill(red,26,35,35,36,39,40,41,46,39,51,34,54,28,54);
  fill(ochre,15,37,27,37,33,43,36,53,32,55,24,55,18,52,15,48);
  fill(honey,15,39,27,39,32,44,35,53,29,54,22,53,18,51,15,47);
  fill(gold,15,41,25,41,30,45,32,51,25,52,19,50,16,47);
  fill(butter,16,41,24,41,28,44,28,47,21,48,16,46);

  // Arms reach forward, two claws on each paw.
  edge(rose,7,36,18,36,16,42,10,46,6,47,3,46,4,41);
  fill(red,6,40,10,38,15,40,10,44,5,45);
  path(coral,5,44,6,41,8,39);
  edge(red,28,39,33,36,37,37,39,40,38,44,34,48,29,49,26,47,27,43);
  fill(rose,27,47,32,46,36,43,37,38,39,41,37,45,34,48,30,49);
  fill(coral,28,44,30,40,34,38,36,39,34,42,31,44);
  for(const [x,y] of [[4,45],[8,45],[27,46],[31,47]]){
    rect(ctx,x-1,y+1,4,3,ink);
    rect(ctx,x-1,y+4,2,1,ink);
    rect(ctx,x,y,2,2,ivory);
    px(ctx,x,y+2,gold);
  }

  // Swept horns, raspberry crest and broad cheeks.
  edge(honey,10,24,7,21,7,18,10,14,11,14,12,17,16,21,15,23);
  fill(ivory,9,23,8,21,8,18,11,15,11,18,14,22,12,24);
  edge(rose,5,33,7,28,9,24,14,20,19,18,25,18,31,21,35,25,36,31,34,35,29,39,22,41,13,41,7,38);
  fill(red,6,34,9,26,13,22,20,19,26,19,32,23,34,27,33,32,28,36,16,38,8,36);
  fill(coral,9,28,12,23,17,21,25,20,30,23,24,23,18,26,15,30);
  path(lit,12,24,15,22,18,21);
  edge(honey,27,22,32,18,35,12,36,16,35,21,31,26);
  fill(butter,28,22,33,18,35,14,35,20,32,24);
  fill(ivory,28,22,33,18,35,14,34,19,30,23);
  edge(web,15,22,17,16,20,11,22,11,22,15,25,12,26,19,23,19,19,22);
  fill(violet,16,22,18,16,21,12,21,19,19,22);
  path(lilac,16,21,18,16,21,12);
  path(violet,19,19,21,13);
  fill(violet,21,20,22,16,25,14,25,19);
  path(lilac,22,17,24,14);

  // Smile, two lower tusks and dark glass eyes.
  fill(ochre,6,35,13,37,24,37,33,33,30,38,25,40,15,41,9,39);
  fill(gold,6,35,13,37,24,37,33,33,29,38,21,40,13,39,8,38);
  path(ink,6,34,9,36,15,37,22,37,29,35,32,33);
  path(butter,10,37,15,38,21,38);
  fill(coral,6,34,8,31,13,30,18,31,21,35,16,36,10,35);
  path(ink,9,35,12,36,24,36,30,34);
  for(const x of [11,17]) rect(ctx,x,32,2,2,wine);
  for(const x of [8,21]){
    fill(gold,x-1,37,x,33,x+2,33,x+4,37);
    fill(ivory,x,37,x,34,x+1,33,x+3,35,x+3,37);
  }
  for(const x of [11,24]){
    rect(ctx,x-1,25,3,7,ink);
    rect(ctx,x-2,26,5,5,ink);
    rect(ctx,x-3,27,7,3,ink);
    rect(ctx,x-2,26,5,4,'#24192b');
    rect(ctx,x-1,26,2,2,ivory);
    rect(ctx,x+1,29,2,1,web);
  }
  rect(ctx,22,26,1,2,ivory);
  path(lit,28,31,30,30);
}

function drawSkeleton(ctx) {
  const { fill } = pixelBrush(ctx);
  const ink='#311744', deep='#4c216e', plum='#65338a', amethyst='#8845b0', glow='#b35ddd';
  const violet='#a556c5', lilac='#cd82e7', blush='#e7a6fa', pearl='#f9d2ff', white='#fff5ff';
  floorShadow(ctx);

  // Jelly dome, broader and flatter along the ground than at the crown.
  fill(ink,2,45,3,29,6,20,12,11,20,5,29,2,38,2,48,6,56,14,
    61,25,63,43,61,52,56,57,46,61,34,63,21,62,10,58,4,53);
  fill(glow,3,45,4,29,7,20,13,11,20,6,29,3,38,3,48,7,55,14,
    60,25,62,43,60,52,55,56,46,60,34,62,21,61,10,57,5,52);
  fill(amethyst,5,44,6,29,10,19,17,11,28,6,40,6,49,11,56,21,
    59,32,60,45,56,53,45,58,28,59,15,56,7,51);
  fill(plum,6,37,10,23,16,16,26,12,43,12,53,18,57,28,58,43,
    52,49,40,53,18,53,7,47);
  fill(deep,7,37,12,27,23,19,43,16,51,20,55,31,53,43,40,49,16,49);
  fill(violet,6,51,14,54,30,57,46,55,57,51,52,56,39,60,24,60,12,57);
  fill(lilac,10,56,21,59,36,61,26,61,17,60);
  fill(lilac,48,58,56,54,61,46,59,53,55,56);
  fill(lilac,3,38,5,47,11,56,6,53,3,46);

  // Two floating bones recede behind the skull.
  for(const [x,y] of [[43,20],[7,35]]){
    lineW(ctx,x,y,x+7,y+7,lilac,2);
    line(ctx,x,y,x+7,y+7,blush);
    for(const d of [0,7]){
      disc(ctx,x+d+1,y+d-1,2,blush);
      disc(ctx,x+d-1,y+d+1,2,lilac);
      rect(ctx,x+d,y+d-2,2,2,pearl);
    }
  }
  disc(ctx,51,36,2,lilac);
  rect(ctx,50,34,2,2,blush);
  rect(ctx,52,40,2,2,lilac);

  // The jaw sits behind the cheekbones, with only a narrow crescent under the bite.
  fill(violet,12,37,39,39,38,46,35,48,28,50,22,50,16,48,14,45);
  fill(lilac,12,38,37,39,35,45,31,47,26,49,21,49,16,47,14,44);
  fill(blush,12,37,37,39,33,43,30,46,25,48,20,48,16,46,14,43);
  fill(deep,14,37,36,39,32,43,28,46,23,47,18,45,16,43);

  // One continuous skull silhouette, including all three rounded tooth lobes.
  fill(violet,8,34,9,28,12,22,18,18,24,16,33,16,39,19,44,25,
    46,32,46,37,42,40,38,41,31,40,
    31,43,30,44,27,44,26,42,
    25,44,24,45,22,45,20,43,20,42,
    19,43,17,43,15,41,15,39,11,38);
  fill('#bd6dda',14,35,31,36,30,42,29,43,27,43,26,41,
    24,44,22,44,20,41,19,42,16,41);
  fill(lilac,9,33,10,26,14,21,20,17,26,16,33,16,39,19,42,23,
    44,30,41,34,36,39,30,39,
    29,42,27,42,25,39,24,43,22,43,20,39,
    19,41,17,41,15,39,11,37);
  fill(blush,10,29,12,23,17,19,23,16,32,16,37,18,40,22,34,22,
    29,25,23,26,17,30,14,29);
  fill(pearl,13,23,17,19,23,16,31,16,26,18,21,19,17,22);
  fill(blush,44,29,46,33,46,37,43,40,44,36);

  fill(deep,18,38,21,34,22,35,22,39);
  rect(ctx,20,36,2,2,ink);

  // The idle model has open violet sockets, dark pupils and a high glint in each.
  for(const [x,y,r,glint] of [[14,31,4,14],[31,32,5,32]]){
    ellipse(ctx,x,y,r+1,6,lilac);
    ellipse(ctx,x,y,r,5,amethyst);
    ellipse(ctx,x,y,r-1,4,plum);
    ellipse(ctx,x+1,y,r-1,4,ink);
    rect(ctx,x-r+3,y-3,2*r-3,7,ink);
    disc(ctx,x+1,y-1,3,'#220e36');
    rect(ctx,glint,y-2,2,2,white);
    px(ctx,glint,y,pearl);
    line(ctx,x-1,y+5,x+1,y+5,blush);
  }

  // Specular crescent at the crown and a second, smaller reflection below it.
  fill(blush,8,18,14,10,21,5,29,3,38,3,47,7,37,5,29,5,19,9,13,14);
  fill(pearl,12,13,16,9,22,7,25,8,24,12,20,15,14,17);
  fill(white,13,13,16,9,21,8,18,11,15,14);
  fill(pearl,7,22,8,19,10,18,11,20,9,23);
  fill(blush,53,14,57,18,60,25,60,31,58,24);
  rect(ctx,56,51,2,2,pearl);
}

function drawCobra(ctx) {
  const ink='#233422', moss='#405e27', green='#60852e', fern='#7fa83b', lime='#aed15a';
  const dark='#917849', ochre='#c6a761', wheat='#e6cf87', cream='#fae9a8', sun='#fff5c7';
  const { fill } = pixelBrush(ctx);
  ellipse(ctx,33,59,22,2,'rgba(0,0,0,.42)');

  // The short hooked tail rises behind the breast, belly facing the viewer.
  fill(ink,29,43,38,39,43,33,50,31,56,33,61,38,62,44,60,49,56,53,53,52,52,48,54,43,51,40,48,40,44,44,39,53,33,56);
  fill(green,36,42,45,34,50,33,55,34,60,39,61,44,59,48,56,51,54,51,53,48,55,43,52,39,47,39,43,44,39,51);
  fill(fern,41,39,45,34,51,33,55,34,58,37,50,35,45,37);
  fill(ochre,38,43,46,37,52,36,57,40,58,46,56,51,54,51,53,48,55,43,52,39,47,39,43,44,39,51);
  fill(cream,44,39,50,36,54,38,56,41,52,39,47,39,42,45);
  fill(wheat,55,42,58,44,57,48,54,49);
  line(ctx,49,36,48,38,ochre);line(ctx,56,38,54,40,ochre);

  // Leaning neck with a narrow S bend and overlapping ventral plates.
  fill(ink,15,17,31,11,39,16,43,24,44,31,41,42,42,48,46,55,44,59,39,61,24,61,18,59,16,55,17,47,21,39,24,31,22,26);
  fill(green,18,18,31,13,38,17,41,24,42,31,39,42,40,48,44,55,43,58,38,59,26,59,20,57,18,54,20,47,23,39,26,31,24,25);
  fill(moss,39,20,42,27,42,33,39,43,40,49,44,55,42,58,36,59,34,50,37,37);
  fill(fern,31,14,37,17,40,23,40,30,37,35,36,26);
  fill(ochre,17,20,31,15,35,21,37,29,35,38,33,46,34,52,37,59,24,59,20,58,18,55,19,48,23,39,25,31,23,26);
  fill(wheat,21,23,32,18,35,25,36,31,32,45,33,52,36,58,23,58,19,55,20,47,24,39,26,31,24,26);
  fill(cream,29,23,34,22,36,29,35,35,32,46,33,54,35,58,25,58,24,51,25,44,30,32);
  for (const [x,y,w] of [[24,27,12],[25,34,10],[22,41,11],[19,48,14],[19,55,15]]) {
    line(ctx,x,y,x+w-1,y+1,ochre);
    rect(ctx,x,y,3,1,dark);
    rect(ctx,x+w-5,y+2,5,1,sun);
  }
  for (const [x,y] of [[37,24],[39,29],[36,37],[35,48],[38,52]]) {
    rect(ctx,x,y,2,1,fern);px(ctx,x+1,y+1,moss);
  }

  // Olive crown, a far eye peeking round the snout and a glossy near eye.
  fill(ink,3,13,5,9,9,7,13,4,20,2,28,3,35,7,39,14,37,19,29,23,16,26,9,25,4,21);
  fill(green,5,13,11,8,16,5,22,4,28,5,34,8,37,14,35,18,28,21,12,23,6,20);
  fill(fern,5,15,12,9,17,5,24,4,29,6,20,7,16,11,11,12,7,17);
  fill(lime,12,9,17,5,23,5,18,7,16,9);
  fill(moss,18,15,22,10,29,9,35,12,36,17,23,20,10,21);
  fill(wheat,5,18,12,19,18,17,25,13,34,11,37,14,36,18,27,22,15,25,9,24,6,21);
  fill(cream,6,19,12,20,19,17,25,14,34,12,35,15,24,18,13,23,7,22);
  fill('#76283c',8,22,15,20,25,18,33,15,30,18,21,21,12,23);
  fill('#fff9dc',17,20,20,19,19,23);fill('#fff9dc',26,18,29,17,28,20);
  fill('#151b1d',4,13,5,10,9,8,10,11,7,15,5,16);
  rect(ctx,6,10,2,2,sun);
  ellipse(ctx,28,11,5,5,moss);
  ellipse(ctx,28,11,4,5,'#182024');
  ellipse(ctx,28,10,3,4,'#202827');
  rect(ctx,26,9,3,3,'#fff');px(ctx,29,10,sun);px(ctx,27,8,sun);px(ctx,30,13,'#99b4a6');
  rect(ctx,10,15,2,1,moss);rect(ctx,16,14,2,1,moss);rect(ctx,19,8,3,1,fern);
  // Forked tongue reads clear of the neck at the small sizes.
  fill('#dc3654',14,21,17,21,12,27,9,28,5,33,6,28,2,27,10,25);
  line(ctx,13,23,9,26,'#ff8b86');
  line(ctx,2,27,9,26,'#ff6870');line(ctx,5,32,9,27,'#ff6870');
}

function drawGolem(ctx) {
  const ink='#342333',deep='#563c45',joint='#765354',clay='#92675a',sand='#ba8467';
  const tan='#d8a77e',peach='#f4c999',sun='#ffe7bb',rust='#a44b28';
  const fire='#ed7120',gold='#ffb530',glow='#ffed82',white='#fff9cb';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,31,60,25,3,'rgba(0,0,0,.44)');

  // Staggered feet and the two short pivots below the waist.
  edge(deep,20,42,29,42,29,53,23,58,17,54);
  fill(joint,20,46,26,47,25,53,18,54);
  edge(clay,10,55,16,49,22,48,29,51,27,57,21,60,13,59,10,57);
  fill(sand,11,55,16,50,21,49,26,51,21,55);
  fill(joint,22,55,27,51,27,56,21,59);
  path(tan,13,53,17,50,21,49);
  edge(deep,32,43,41,43,41,54,37,58,31,54);
  fill(joint,32,46,37,47,37,54,32,53);
  edge(joint,28,55,34,51,41,51,45,55,44,60,40,62,30,61,27,59);
  fill(clay,29,55,35,52,40,52,39,56,40,61,31,60);
  fill(sand,29,55,34,52,40,52,38,56);
  path(tan,30,54,34,52,38,52);

  // Joined stone ribs, wide at the shoulders and tapered at the hip.
  edge(joint,17,34,44,34,42,44,38,49,21,47);
  fill(clay,20,40,37,42,35,48,22,46);
  edge(clay,13,25,21,20,43,20,49,32,43,41,34,44,20,42);
  fill(sand,15,28,39,31,35,43,20,41);
  fill(tan,16,30,26,31,28,40,20,38);
  fill(joint,39,32,47,28,45,37,42,40,35,43);
  edge(clay,13,20,39,15,46,17,46,25,41,33,33,34,18,31);
  fill(tan,14,20,38,22,36,32,19,30);
  fill(sand,14,21,34,25,36,32,20,30);

  // Far shoulder and a fist lifted in front.
  edge(joint,6,24,14,21,17,28,12,35,4,33);
  fill(deep,6,25,14,28,13,31,5,29);
  edge(sand,5,21,9,15,15,13,18,16,19,23,16,27,10,26,5,24);
  fill(peach,6,21,10,16,15,14,15,18,10,21);
  fill(tan,6,21,12,20,16,25,11,25);
  path(sun,9,16,13,14,15,14);
  edge(joint,2,29,6,26,13,28,17,31,15,36,6,37,2,34);
  fill(tan,3,29,7,27,13,29,11,32,5,32);
  fill(clay,11,32,14,29,16,32,14,35,10,36);
  edge(clay,1,36,5,32,12,33,16,37,15,44,11,48,4,46,1,43);
  fill(sand,2,37,6,34,11,34,12,41,8,46,4,45,2,43);
  fill(tan,2,37,5,33,11,34,8,38);
  fill(joint,12,35,15,38,14,43,11,47,9,46,12,41);
  path(peach,3,35,5,33,9,34);
  path(clay,2,40,5,41,6,45);

  // The nearer gauntlet hangs low, with a chipped bevel on each end.
  edge(joint,43,22,51,22,59,35,55,39,50,39,44,31);
  fill(deep,44,26,52,23,56,29,47,33);
  path(clay,48,34,54,31,56,31);
  edge(sand,39,17,44,13,51,14,57,19,59,25,55,29,47,31,41,28,38,24);
  fill(tan,40,18,50,19,52,26,42,28,39,24);
  fill(peach,40,18,45,14,50,15,52,20);
  fill(clay,42,28,51,26,55,28,47,30);
  path(sun,41,17,45,14,49,15);
  edge(clay,45,37,52,33,59,32,62,36,60,43,48,44,44,41);
  fill(sand,46,37,52,34,59,33,56,42,47,42);
  fill(tan,46,37,52,34,59,33,56,37);
  path(peach,47,36,53,34,56,34);
  edge(clay,45,45,48,42,59,42,62,46,61,56,56,61,48,59,44,54);
  fill(sand,46,45,50,43,56,44,55,54,51,58,46,55,45,52);
  fill(tan,46,45,49,43,58,43,55,47,49,47);
  fill(joint,55,54,61,49,60,56,56,60,51,58);
  path(peach,47,44,50,43,55,43);
  path(clay,46,51,49,50,51,52,51,56);

  // Lower stone juts out beyond a recessed, dark chin seam.
  const umber='#653e37',brick='#a66647';
  edge(joint,14,17,26,15,42,16,42,21,37,26,31,26,19,24,15,21);
  fill(brick,15,18,39,19,36,25,20,23,16,21);
  fill(sand,16,19,35,21,34,24,22,23,18,22);
  fill(tan,15,18,37,19,35,22,19,21);
  fill(clay,37,19,41,18,40,21,36,24);
  path(peach,16,18,24,18,35,19);
  path(deep,19,24,31,26,36,26,39,24);

  // Angled capstones shade the face. Separate dark sockets keep both embers clear.
  edge(umber,15,8,35,6,43,8,43,15,38,19,18,18,15,16);
  fill(brick,16,10,36,10,36,18,17,17,16,16);
  fill('#c4855d',17,11,33,11,35,17,17,16);
  fill('#7e4f3f',36,11,42,9,42,15,38,18,36,18);
  path('#d99362',17,16,34,16);
  path('#8b5640',19,17,35,18);
  path(ink,17,17,32,17,38,18);
  path(umber,16,10,30,11,36,11);

  edge(umber,14,7,18,4,28,1,35,1,40,3,44,7,43,9,37,11,15,9);
  fill(sand,15,7,22,4,31,2,28,9,16,8);
  fill(tan,15,7,20,4,29,2,32,2,28,6);
  fill(clay,28,9,30,5,34,2,39,4,43,7,38,10);
  fill('#cb9166',30,6,34,2,37,3,39,6,35,8);
  fill('#995c40',28,9,30,6,35,8,38,10);
  path(peach,17,5,22,3,28,2);
  path(ink,27,9,29,5,33,1);
  for(const x of [20,30]){
    rect(ctx,x-3,12,7,3,umber);
    rect(ctx,x-2,11,5,5,ink);
    rect(ctx,x-1,10,3,7,ink);
    rect(ctx,x-1,12,3,4,fire);
    rect(ctx,x,11,1,5,fire);
    rect(ctx,x,12,2,3,gold);
    rect(ctx,x,13,1,2,white);
  }

  // A glowing diamond set into the broken chest plates.
  path(rust,25,32,22,29,22,27,20,26);
  path(fire,24,31,22,29,22,27);
  path(rust,33,32,36,30,37,28,40,27);
  path(gold,34,31,36,30,37,28);
  path(rust,23,36,19,36,18,38);
  path(fire,24,35,20,36);
  path(rust,31,37,32,40,35,41,36,43);
  path(gold,31,38,33,40);
  edge(rust,20,33,27,26,29,26,36,33,36,35,29,42,27,42,20,35);
  fill(fire,21,34,28,27,35,34,28,40);
  fill(gold,23,34,28,29,33,34,28,39);
  fill(glow,23,34,28,29,29,35,28,38);
  fill(white,25,33,28,30,31,33,28,36);
  line(ctx,25,31,28,28,sun);
  px(ctx,24,41,gold);
  px(ctx,31,43,gold);
}

function drawSlimeKing(ctx) {
  const ink='#122a2d',deep='#086342',pine='#0f8d48',green='#1fb744',leaf='#44d339';
  const lime='#75ec44',mint='#acfb79',spark='#f4ffcc',eye='#122021';
  const bronze='#ad531f',amber='#e58b1e',gold='#ffbf29',lemon='#ffe762',ivory='#fffbd2';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,32,55,27,3,'rgba(0,0,0,.38)');
  // A wide jelly dome, leaning into a bounce to the left.
  edge(deep,1,43,4,38,9,34,14,27,21,22,27,19,36,18,43,20,51,25,55,30,58,37,62,42,62,48,59,52,53,54,43,55,33,58,17,57,10,55,4,51,1,47);
  fill(pine,2,44,6,38,14,30,20,24,32,20,44,22,52,28,57,38,61,43,61,47,58,51,52,52,44,53,33,56,18,56,10,54,5,50,2,47);
  fill(green,3,42,8,36,21,24,39,20,50,27,56,36,57,41,52,46,42,49,29,50,21,49,14,52,8,50,5,47);
  fill(leaf,8,36,16,26,25,21,33,19,42,21,50,26,54,33,49,39,39,42,22,41,12,39);
  fill(lime,15,28,23,22,30,20,38,20,45,23,50,27,41,30,28,30,20,29);
  fill('#36c139',38,30,48,28,52,33,48,37,42,38);
  fill('#17a64a',37,49,48,46,51,42,55,41,52,46,47,49);
  fill('#23c14d',4,43,7,47,13,48,18,46,16,50,10,51,6,48);
  path('#4bdb53',4,42,7,39,8,39);
  path('#2bbb5a',25,55,34,54,38,52);
  line(ctx,54,50,58,48,'#52d367');
  // Broad reflected facets on the light side of the slime.
  fill(mint,10,34,16,27,21,25,22,28,15,33);
  path(spark,14,30,17,27,20,26);
  rect(ctx,11,33,3,2,mint);
  rect(ctx,7,37,2,2,mint);
  line(ctx,46,25,49,27,mint);

  // Glossy black eyes and the little surprised O.
  for(const [x,y] of [[15,35],[30,36]]){
    fill(eye,x-3,y,x,y-4,x+3,y-4,x+4,y-2,x+3,y+1,x+1,y+4,x-2,y+4,x-3,y+2);
    rect(ctx,x-3,y,2,3,eye);
    rect(ctx,x,y-3,2,2,ivory);
    px(ctx,x-1,y-2,ivory);
    px(ctx,x-2,y+2,'#426255');
  }
  ellipse(ctx,22,42,3,4,'#119543');
  ellipse(ctx,22,42,2,3,deep);
  rect(ctx,21,40,3,4,'#063c32');
  rect(ctx,20,41,2,3,'#063c32');
  line(ctx,21,46,23,46,'#64e762');

  // Slightly tilted velvet cap and three raised, ball-tipped gold points.
  ellipse(ctx,32,23,12,3,'#3aad37');
  ellipse(ctx,33,22,11,2,'#238f36');
  fill(bronze,22,10,27,13,36,6,37,4,41,10,43,18,23,17);
  disc(ctx,37,5,3,bronze);disc(ctx,37,5,2,gold);rect(ctx,36,3,2,2,ivory);
  edge('#be2633',23,16,25,11,29,8,35,7,39,8,43,12,42,18,37,21,26,21);
  fill('#ec3e3c',25,13,29,9,35,8,38,9,42,12,35,16,30,16);
  path('#ff8870',27,11,30,9,34,9);
  fill('#962237',35,16,41,12,40,16,36,18);
  fill('#6c381e',20,7,26,13,29,10,34,15,40,13,46,7,44,21,40,23,31,25,24,24,21,22);
  fill(amber,21,8,26,15,29,11,34,16,40,14,45,9,43,20,39,22,31,24,23,22);
  fill(gold,21,9,27,15,29,12,34,16,40,14,45,9,42,18,35,20,31,22,24,21);
  path(lemon,22,11,26,15,29,11,34,16,40,14,44,10);
  path(ivory,22,10,25,14);
  path(lemon,23,21,29,23,35,22,42,20);
  line(ctx,25,22,29,23,ivory);
  fill('#ae4225',25,18,29,13,33,18,29,23);
  fill('#f43136',26,18,29,14,32,18,29,21);
  fill('#ff7860',26,18,29,14,29,18);
  rect(ctx,28,16,2,1,ivory);
  fill('#047883',35,18,38,15,41,17,38,21);
  fill('#41e7be',35,18,38,15,38,19);
  px(ctx,37,17,spark);
  line(ctx,23,16,24,19,'#2870aa');
  for(const [x,y] of [[21,7],[45,8]]){
    disc(ctx,x,y,3,ink);disc(ctx,x,y,2,amber);
    rect(ctx,x-2,y-2,4,4,gold);
    rect(ctx,x-2,y-1,3,2,lemon);
    rect(ctx,x-1,y-2,2,2,ivory);
  }
}

function drawIceGolem(ctx) {
  const ink='#302e53', dusk='#7775a6', lilac='#b4b7dc', ice='#d8def5', snow='#eff3ff', white='#fff';
  const { fill } = pixelBrush(ctx);
  ellipse(ctx,32,60,28,3,'rgba(0,0,0,.43)');

  // Far fist curls under the shoulder.
  fill(ink,12,20,27,27,22,50,17,54,7,54,3,51,1,46,2,40,1,40,3,34,7,28,6,28,8,24);
  fill(lilac,13,22,23,29,19,50,15,52,8,52,4,49,3,44,5,37,3,38,6,32,10,26);
  fill(snow,14,22,21,30,15,43,16,51,8,50,5,45,6,37,3,38,6,32,10,26);
  fill(white,12,26,17,28,12,34,9,43,11,50,7,47,6,41,8,34,4,37,7,31);
  fill(ice,16,30,14,39,15,48,13,44,12,39);

  fill(lilac,6,30,10,23,16,24,19,34,17,40,13,34);
  fill(ice,6,30,11,24,12,32);
  fill(lilac,10,50,16,49,19,51,17,53,12,53);
  fill(snow,9,47,15,48,16,51,12,52);
  fill(lilac,13,53,17,51,18,53);

  // Translucent slime, with a band of refracted light and rising bubbles.
  fill(ink,18,29,45,28,49,53,42,58,26,59,19,57,14,52,14,43);
  fill('#315bb0',19,32,44,31,46,52,41,56,27,57,20,55,16,51,16,43);
  fill('#468dde',19,33,38,32,43,42,41,54,29,56,21,54,17,51,17,42);
  fill('#57aff3',17,45,21,38,33,38,40,41,41,52,30,53,22,52,18,50);
  fill('#85d4fc',17,46,24,43,35,42,42,44,41,47,32,46,22,47,17,50);
  fill('#b2eaff',17,46,21,44,26,44,21,45,17,48);
  for(const [x,y,r] of [[23,42,1],[22,46,2],[36,41,1],[35,45,1],[34,50,2]]) {
    disc(ctx,x,y+1,r,'#4b9feb');
    disc(ctx,x,y,r,'#abe6ff');
    rect(ctx,x+1-r,y+1-r,r,1,white);
  }

  fill(dusk,16,36,17,36,16,44,17,50,19,54,14,51);
  fill(lilac,14,36,16,36,15,44,16,51,13,47);
  fill(snow,12,40,14,46,14,52,11,51);
  fill(ink,39,53,43,57,42,59,33,59,38,57);

  // Near arm hangs lower. Long locks split into blunt fingertips.
  fill(ink,38,16,49,17,55,21,60,29,62,38,61,37,63,44,63,52,60,58,55,62,45,62,40,59,38,55,39,46,40,38,35,29);
  fill(lilac,40,18,49,19,54,23,58,29,60,35,58,34,61,45,61,51,58,57,54,60,46,60,41,57,40,54,42,37,38,30);
  fill(snow,41,19,49,19,54,23,58,29,60,35,56,31,60,41,60,48,57,45,58,51,54,57,48,59,42,56,40,52,42,35);
  fill(ice,43,24,51,25,56,30,51,28,55,32,48,30,43,29);
  fill(white,49,20,54,23,58,30,54,26,52,25,49,24);
  fill(white,42,29,51,31,56,35,59,42,54,38,55,45,52,51,46,56,44,56,48,48,49,42,45,48,40,51,41,43);
  fill(ice,48,34,52,40,51,46,49,51,50,44);
  fill(lilac,55,48,54,54,50,59,48,59,52,54);
  fill(ice,43,52,49,44,46,51,41,55);
  fill(ice,42,30,46,34,45,41,43,37,41,36);

  fill(dusk,39,24,43,28,43,35,40,43,39,51,39,38,33,31);
  fill(ice,42,25,45,32,43,41,41,47,42,36,39,31);
  fill(white,44,23,53,26,56,32,50,29,45,29);

  fill(dusk,41,40,40,51,43,56,40,58,37,55,37,50);
  fill(lilac,41,47,43,54,45,58,41,57,38,54,38,51);
  fill(snow,42,41,45,51,42,54,39,53,39,50);

  // Broad ruff and the uneven tufts along its lower edge.
  fill(dusk,7,25,9,19,15,14,20,11,27,8,24,7,27,5,31,6,35,2,41,1,38,7,43,7,50,17,52,24,56,31,44,29,42,36,38,40,35,39,31,43,27,41,24,43,21,40,18,41,16,38,12,36,9,29,5,29);
  fill(lilac,9,24,11,19,19,13,30,9,27,7,32,8,36,4,39,3,36,9,43,9,48,18,50,24,54,29,43,27,40,35,38,38,35,37,31,41,27,39,24,41,21,38,19,39,17,36,13,34,11,27,7,27);
  fill(snow,10,23,14,18,23,13,30,11,40,11,47,17,49,25,52,28,43,26,41,32,36,36,32,37,22,37,15,34,12,30,11,26,8,26);
  fill(white,12,23,19,15,29,12,39,13,45,20,46,25,44,24,42,30,35,34,24,35,16,33,12,29,15,26,9,25);

  fill(lilac,6,27,13,25,15,28,8,30);
  fill(ice,6,28,10,24,16,25,14,30,11,29,9,29);
  fill(white,6,28,11,24,16,25,13,27,9,27);
  fill(lilac,46,17,52,21,56,31,45,28,44,34,41,33,43,26);
  fill(snow,46,17,51,22,54,29,45,27,42,31,43,24);
  fill(white,44,17,47,18,51,24,49,23,50,26,46,25,43,28);

  // Honey-colored horns, partly covered by the swept forelock.
  fill(ink,14,16,12,11,14,5,21,11,22,15,17,17);
  fill('#eb954b',15,16,14,11,14,7,20,12,20,14,17,16);
  fill('#ffda89',14,7,19,11,15,14);
  line(ctx,15,9,16,10,'#fff4c3');
  fill(ink,37,16,44,7,47,10,47,16,45,19,40,18);
  fill('#e99147',39,15,44,9,45,11,45,16,44,17,41,17);
  fill('#ffcf7f',39,15,44,9,45,14,43,16);
  fill('#fff0bd',41,13,44,9,44,12);
  fill(ice,14,20,18,14,28,10,36,10,42,20,33,16,30,18,27,15,21,17,22,15);
  fill(white,12,21,17,15,23,12,30,9,28,7,32,8,36,4,38,3,36,9,42,9,38,13,41,18,33,14,31,16,28,13,21,16,24,13,17,16);

  // Shallow zig-zag smile and dark glassy eyes.
  for(const [x,y] of [[19,20],[32,20]]) {
    rect(ctx,x-3,y-2,6,4,'#191935');
    rect(ctx,x-2,y-3,4,6,'#191935');
    rect(ctx,x-2,y-2,2,2,white);
    px(ctx,x-2,y-3,lilac);
    px(ctx,x-1,y-1,'#bedbfe');
    rect(ctx,x,y+1,2,1,'#4f4e78');
  }
  fill(dusk,14,21,16,23,20,26,23,25,26,27,30,26,33,27,37,23,42,22,39,24,34,28,30,28,26,29,23,27,20,28,14,25);
  px(ctx,17,23,dusk);
  px(ctx,23,27,dusk);
  px(ctx,36,23,dusk);
}

function drawSpider(ctx) {
  const ink='#211c34', deep='#38304d', violet='#504665', slate='#685f85', mist='#877fa8';
  const pearl='#aba7d3', glint='#dedbff', blue='#8f91c7', iris='#171323', light='#fff6ed';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,32,54,20,2,'rgba(11,7,25,0.38)');

  // Far knees show above the shoulders. Alternate the feet to open the stride.
  edge(violet,18,25,13,17,11,18,9,24,7,23,9,15,12,12,15,13,21,20);
  fill(slate,10,16,12,13,15,14,19,19,15,19,13,16);
  path(blue,10,17,12,14,14,14,17,17);
  edge(violet,41,22,48,14,51,13,54,15,57,23,55,26,51,18,49,19,45,26);
  fill(slate,44,21,49,15,52,15,54,18,50,17,46,23);
  path(blue,45,20,49,15,51,15,53,17);
  edge(deep,16,29,9,23,7,23,4,29,3,36,1,36,1,28,3,22,6,19,10,19,17,24);
  fill(slate,2,29,4,22,7,20,10,20,15,24,14,27,10,23,6,23,3,31);
  path(pearl,4,23,6,20,9,20);
  path(mist,2,32,2,29,4,24);
  edge(deep,43,28,52,21,57,21,60,24,62,31,62,40,61,41,59,39,58,32,55,26,53,26,46,33);
  fill(slate,45,28,53,22,57,22,59,25,61,32,61,38,59,32,56,25,53,25,45,31);
  path(mist,47,27,53,22,57,22,59,25,61,31);
  path(pearl,54,22,57,22);

  // One broad, faceted slime shell. A cool plane sweeps down the near temple.
  edge(deep,12,29,13,23,17,17,23,12,29,10,35,10,41,13,46,18,49,24,
    50,30,49,35,46,39,40,42,32,44,24,43,18,41,14,37,12,33);
  fill(violet,13,27,16,20,21,15,27,12,37,12,43,16,47,22,49,28,48,35,43,39,35,42,23,41,16,37,13,33);
  fill(slate,13,27,16,21,22,15,28,12,38,13,43,17,46,23,47,30,41,35,27,36,16,33,13,31);
  fill(mist,15,24,18,18,24,13,31,11,35,11,40,14,42,18,40,21,34,22,24,20);
  fill(blue,17,21,21,16,28,12,33,11,27,16,25,20);
  fill(pearl,19,19,23,15,29,12,33,12,28,14,25,17);
  path(glint,21,17,24,14,27,13);
  fill('#7673a2',32,12,38,14,41,17,44,23,45,31,40,33,35,32,35,22);
  fill(blue,33,13,37,15,40,20,41,27,40,32,35,32,35,21);
  fill(pearl,35,22,38,22,39,31,35,32);
  fill(mist,18,22,25,20,23,25,16,27);
  fill('#5b5272',13,31,19,34,32,36,42,34,46,32,43,38,35,41,23,40,16,37);
  path(slate,19,40,24,42,32,43,37,42);

  // Front pair on the far side. The lifted foot is tucked into the gap.
  edge(violet,15,30,10,26,7,26,4,30,1,42,1,46,3,46,8,33,10,31,14,35);
  fill(slate,2,42,5,30,8,27,10,27,14,31,14,33,10,30,8,30,6,34,3,43);
  path(mist,2,42,5,31,8,27,10,27,13,30);
  path(pearl,6,30,8,28,10,28);
  edge(deep,16,36,12,35,9,37,7,43,7,50,9,50,12,42,16,40);
  fill(slate,8,46,10,38,13,36,16,38,12,41,9,48);
  path(blue,8,46,10,39,12,37,14,37);

  // Two large glossy eyes, two satellite eyes and the very low smile.
  for(const [x,y] of [[19,27],[30,28]]){
    rect(ctx,x-1,y-4,3,9,iris);
    rect(ctx,x-2,y-3,5,7,iris);
    rect(ctx,x-3,y-2,7,5,iris);
    rect(ctx,x+(x===19?0:-1),y,2,1,light);
    rect(ctx,x-1,y-2,3,2,light);

    rect(ctx,x+1,y+2,1,1,pearl);
  }
  path(mist,13,25,13,28,15,29);
  for(const [x,y] of [[14,26],[38,29]]){
    rect(ctx,x===38?37:x,y-1,x===38?3:2,3,iris);

    px(ctx,x,y-1,light);
  }
  rect(ctx,14,32,3,2,'#df7c9e'); rect(ctx,34,33,4,2,'#df7c9e');
  rect(ctx,14,32,2,1,'#ffa9ae'); rect(ctx,35,33,3,1,'#ffa9ae');
  path(iris,16,34,19,35,23,36,31,36,34,35);
  path(mist,23,37,30,37);

  // A long supporting leg catches the light, then drops behind the raised knee.
  edge(deep,43,33,50,27,53,27,56,31,59,41,59,48,57,50,55,46,53,37,51,33,46,37,43,37);
  fill(slate,44,34,51,28,53,28,55,31,58,41,58,47,56,45,54,35,52,32,50,32,45,36);
  path(mist,45,33,51,28,53,28,55,32,58,41);
  path(pearl,51,29,53,29,55,33);
  path(blue,55,35,57,42,57,45);
  edge(deep,39,35,42,32,45,33,47,36,47,43,45,52,43,56,41,56,41,51,42,42,41,39,39,38);
  fill(slate,40,35,42,33,45,34,46,37,46,43,44,51,42,55,43,43,42,37);
  fill(mist,42,34,45,35,45,43,43,48,44,38);
  path(pearl,42,34,44,34,45,36,45,39);
  path(pearl,44,43,43,50,42,53);
}

function drawWizard(ctx) {
  const ink='#251944', deep='#412e79', fold='#564198', hat='#7056bf', lilac='#9a80eb';
  const shade='#6650a6', body='#917adb', light='#ad97f5', shine='#e3cdff';
  const amber='#d98127', gold='#ffca51', cream='#fff1a5';
  const { fill } = pixelBrush(ctx);
  floorShadow(ctx);

  // Two wisps lift either side of the scalloped cloak.
  fill(ink,3,44,5,37,8,37,13,43,12,49,8,50,5,48);
  fill(shade,4,44,6,38,8,38,12,44,11,48,8,49,5,47);
  fill(body,4,43,6,38,8,38,11,43,9,47,6,46);
  line(ctx,5,42,6,39,shine);
  fill(ink,48,49,53,43,57,42,58,46,57,51,54,54,50,54,48,52);
  fill(shade,49,49,54,44,56,43,57,46,56,51,53,53,50,52);
  fill(body,49,49,54,44,56,43,55,49,52,52,50,51);
  line(ctx,52,46,55,44,shine);
  fill(ink,9,53,10,44,15,34,45,39,50,46,51,54,49,58,46,59,43,63,38,63,31,61,23,63,19,62,16,58,12,58,10,56);
  fill(shade,10,53,11,44,16,35,44,39,49,46,50,53,48,57,45,58,42,62,38,62,31,60,23,62,20,61,17,57,13,57);
  fill(body,10,52,12,42,18,36,44,41,47,46,47,53,45,56,43,56,41,60,37,60,32,58,29,58,24,60,21,60,18,56,14,56,11,54);
  fill(light,11,51,12,44,17,41,26,48,20,49,17,52,13,54);
  line(ctx,12,50,13,46,shine);
  rect(ctx,14,46,2,2,shine);
  line(ctx,21,57,23,58,light);
  rect(ctx,35,56,4,1,light);
  line(ctx,46,47,46,50,light);

  // Warm, luminous eyes tucked into the shadow of the brim.
  fill('#423674',12,39,16,33,47,39,43,44,37,47,29,49,22,48,16,46,13,43);
  fill('#302358',12,39,17,33,47,39,43,44,36,43,23,40,16,39,13,41);
  for(const [x,y] of [[13,40],[25,42]]){
    rect(ctx,x,y-2,4,5,'#f0b47c');
    rect(ctx,x+1,y-3,2,7,'#ffd28f');
    rect(ctx,x,y-1,4,3,'#ffdb9f');
    rect(ctx,x+1,y-3,2,4,'#ffedb8');
    rect(ctx,x,y-2,2,2,'#fff9dc');
  }
  line(ctx,19,42,20,43,'#ffd9a1');
  line(ctx,21,43,22,42,'#ffd9a1');
  rect(ctx,20,44,2,1,'#ffc281');

  // Bent crown, with the near edge folding over a darker underside.
  fill(ink,11,35,14,27,21,14,27,7,34,2,41,1,47,3,52,8,53,13,46,13,43,14,41,18,41,23,46,33,46,38);
  fill(fold,12,35,15,27,22,14,28,7,34,3,41,2,47,4,51,8,52,12,46,12,42,14,40,18,40,23,45,33,45,37);
  fill(hat,13,33,16,26,23,14,29,7,35,3,41,2,46,4,50,9,46,8,41,10,37,15,35,22,37,29,40,35,23,32);
  fill('#8367d8',16,30,20,21,25,13,30,7,35,4,41,3,33,8,27,16,24,23,23,30);
  line(ctx,22,16,27,10,lilac);
  line(ctx,28,9,32,6,lilac);
  line(ctx,35,3,40,2,'#ba9af9');
  rect(ctx,31,6,3,1,shine);
  fill(deep,40,16,42,12,46,10,51,11,51,12,45,12,42,14);
  fill(ink,6,39,7,35,10,33,13,32,15,30,23,31,38,35,44,32,50,35,54,41,53,44,48,45,39,43,24,39,16,38,12,39,10,41);
  fill(deep,7,39,8,36,12,33,16,31,26,32,44,33,49,36,53,41,52,43,47,44,38,42,23,38,15,37,11,38,10,40);
  fill(fold,7,38,9,35,14,32,16,29,22,30,34,32,42,33,45,33,50,38,52,42,46,42,26,36,17,35,11,35);
  fill(hat,9,35,14,32,16,28,23,29,36,32,42,33,45,32,43,35,34,35,22,33,14,33);
  line(ctx,10,34,14,32,lilac);
  rect(ctx,14,31,6,1,'#b098fa');

  // A four-pointed pendant on the end of the hat.
  lineW(ctx,50,12,52,19,'#703e39',2);
  line(ctx,51,12,53,19,gold);
  fill('#8d4c2c',45,23,49,20,53,15,56,20,62,22,57,26,53,32,50,26);
  fill(amber,46,23,50,20,53,16,56,21,61,22,56,26,53,31,51,26);
  fill(gold,46,23,50,20,53,16,56,21,60,22,55,25,53,30,51,25);
  fill(cream,46,23,50,20,53,16,54,22);
  line(ctx,52,20,52,24,'#fff5b5');
  rect(ctx,52,21,3,2,'#fffbd4');
}

function drawAlien(ctx) {
  const ink='#11182c', sea='#205262', shade='#2e7176', jade='#46958d';
  const skin='#5db5a1', aqua='#89e1bf', rim='#c3f6d8', iris='#5c8296', shine='#f5fff5';
  const carbon='#242839', ash='#393e50', slate='#4b5565', haze='#6c797e';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,33,60,18,2,'rgba(5,18,29,.42)');

  // Two short floating feet, tucked under the much longer arms.
  edge(sea,23,43,34,43,31,51,30,55,28,57,25,57,23,55,22,50);
  fill(jade,23,46,30,47,26,56,24,55);
  path(skin,23,49,24,53,25,54);
  edge(sea,32,45,44,42,43,50,41,57,39,60,37,60,33,56,31,51);
  fill(shade,33,48,41,46,41,54,38,59,34,55);
  fill(jade,33,48,38,49,37,54,39,58,35,55);
  path(skin,34,50,35,53,36,54);

  // The far hand is raised in a loose, three-fingered greeting.
  edge(sea,26,27,19,28,16,31,14,37,12,35,9,34,7,35,11,42,15,44,19,43,23,36);
  fill(jade,17,31,22,29,20,35,17,41,14,42,9,37,11,35,15,39);
  path(aqua,16,34,18,31,20,30);
  edge(shade,8,37,6,32,4,27,5,25,7,25,10,30,10,23,12,22,13,24,13,31,16,29,17,30,16,34,12,39);
  fill(jade,9,36,6,29,6,26,10,32,12,25,12,33,16,31,13,36);
  path(skin,6,27,8,31,9,32);
  path(aqua,11,24,11,30);
  path(sea,9,37,10,34,13,33);
  rect(ctx,5,25,2,2,slate); rect(ctx,11,23,2,2,slate);
  px(ctx,6,25,rim); px(ctx,11,23,rim);

  // Collar and uninterrupted graphite stripe on the front of the torso.
  edge(sea,22,24,37,23,44,28,46,35,43,42,42,47,37,50,30,50,24,47,21,43,22,37,19,34,19,30);
  fill(shade,20,29,38,26,44,32,39,47,33,49,26,48,22,43,23,37,20,34);
  fill(jade,20,30,29,31,27,37,23,36,20,34);
  fill(jade,31,31,40,28,41,33,37,36,31,37);
  fill(jade,31,39,36,38,38,40,36,45,31,48);
  path(skin,32,32,38,30,40,30);
  path(sea,20,35,25,37,33,37,38,35);
  fill(ash,24,30,33,29,31,37,32,43,31,50,27,49,25,46,25,38,23,36);
  fill(slate,25,32,30,32,29,37,24,36);
  path(carbon,25,38,30,38);
  fill(carbon,21,26,39,23,43,28,31,32,24,30);
  path(ink,22,28,29,31,34,31,42,28);

  // Long near arm and folded fingertips.
  edge(sea,41,28,46,28,50,30,52,34,52,42,54,45,56,51,55,54,53,54,50,50,50,55,48,57,46,56,44,50,42,52,40,51,41,46,45,42,44,37,41,34);
  fill(shade,41,29,46,29,50,32,51,36,50,42,53,46,55,51,54,53,49,48,48,55,46,52,46,47,42,50,42,47,47,42,46,36);
  fill(jade,42,29,46,29,49,32,50,37,47,39,46,35,43,33);
  fill(jade,47,40,50,38,49,43,53,47,48,46,43,49,44,46);
  path(skin,43,30,46,30,48,32);
  path(aqua,44,30,45,30);
  path(skin,47,41,46,44,44,46);
  path(sea,47,47,49,49,48,54);
  rect(ctx,41,49,2,2,ash); rect(ctx,47,54,2,2,slate); rect(ctx,53,52,2,2,ash);

  // Oversized shield-shaped head with the dark central band carried around the crown.
  edge(sea,15,13,16,9,19,5,24,2,30,1,38,2,43,4,47,8,49,12,49,17,47,21,43,25,37,28,29,29,23,28,19,25,17,21);
  fill(shade,16,12,19,6,28,2,38,3,45,6,48,12,46,20,39,25,31,28,23,26,18,21);
  fill(jade,16,13,19,6,26,3,37,3,44,6,47,11,44,16,39,19,35,24,28,26,22,24,19,19);
  fill(skin,17,12,21,6,26,4,38,3,44,6,36,9,31,14,22,15);
  fill(shade,32,13,42,10,45,11,38,14);
  path(aqua,18,10,20,7,22,6);
  path(jade,22,5,24,4,27,3);
  path(skin,37,4,41,5,45,8,47,12);
  path(rim,37,3,40,4,41,4);
  path(sea,20,24,25,26,31,26);
  fill(carbon,20,10,23,5,28,2,36,2,33,8,31,16,30,20,26,21,22,20,20,16);
  fill(ash,20,10,24,4,29,2,35,2,32,8,30,17,28,20,24,19,21,15);
  fill(slate,22,8,25,4,29,2,35,2,32,7,31,11,21,12);
  path(haze,25,5,29,3,33,3);
  path(iris,28,3,31,3);
  path(carbon,20,12,21,16,23,19,28,20);
  // Foreshortened far eye and the slanted dark glass on the near cheek.
  edge(ash,16,14,17,13,18,15,19,19,18,21,16,19);
  rect(ctx,17,15,1,2,shine);
  edge(carbon,36,19,38,15,41,13,44,13,46,15,45,20,42,23,38,24,36,22);
  fill(ash,37,19,40,15,44,14,45,16,44,20,41,22,38,22);
  fill(slate,38,18,40,15,44,14,44,17,41,19);
  rect(ctx,39,15,3,3,shine);
  px(ctx,38,17,aqua); px(ctx,42,15,iris);
  path(iris,41,21,43,20,44,18);
  px(ctx,42,20,rim);
  path(skin,34,21,35,23,37,24);
  path(ink,15,12,15,8,19,4,23,2,27,1,33,1);
  path(sea,16,9,19,5,22,4,26,3);
  path(skin,18,8,20,6,23,5);
}

function drawBee(ctx) {
  const ink='#382131', honey='#ffb139', gold='#ffcd4e', lemon='#ffe37c', butter='#fff2a0';
  const cocoa='#62372d', brown='#855235', mahogany='#492837', ochre='#be6725', amber='#ed8c21';
  const pale='#ceefff', ice='#a5d5f9', frost='#eefbff', pool='#7da8d6', lake='#485f91', white='#fff8e7';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,33,61,13,1,'rgba(12,9,32,0.28)');

  // A short upright wing and a long, swept one. Leave the two tips far apart.
  edge(pool,15,23,14,15,15,8,18,3,21,2,24,3,27,8,28,15,27,24);
  fill(ice,16,20,15,14,16,8,19,4,22,3,25,6,26,11,25,19);
  fill(pale,16,16,16,10,18,5,21,3,24,5,25,10,23,16);
  path(frost,16,12,17,7,19,4,22,4);
  edge(lake,32,28,37,19,44,10,51,5,56,4,60,5,62,9,62,13,
    60,18,55,24,48,28,37,33);
  fill(pool,33,28,39,18,46,10,52,6,57,5,60,7,62,12,59,18,53,24,43,29,37,32);
  fill(ice,34,27,38,19,45,11,51,7,56,5,60,7,61,12,58,18,51,23,39,29);
  fill(pale,37,23,43,14,49,9,54,6,58,6,60,8,59,13,54,18,45,23,38,25);
  fill(frost,43,15,49,9,54,7,58,7,55,9,50,10);
  path(frost,40,18,44,13,49,9,53,7,56,7);
  path(ice,42,23,48,19,52,16);

  // Far legs trail with the body as the little forefeet come together.
  path(ink,21,46,20,54,18,58);
  path(cocoa,22,47,21,54,19,58);
  edge(mahogany,18,54,20,54,20,58,19,59,17,59,17,57);
  path(brown,18,58,19,55);
  path(ink,27,49,28,54,27,57);
  rect(ctx,26,54,3,4,cocoa);
  rect(ctx,26,57,2,2,ink);

  // Lower shell with a round amber tip. Let the dark saddle follow the curve.
  edge(ochre,15,33,27,25,37,25,43,28,48,33,51,39,51,45,49,50,45,54,
    40,56,34,56,27,54,21,51,17,46);
  fill(amber,26,48,40,28,46,32,50,39,50,45,48,50,43,54,38,55,33,54);
  fill(honey,28,49,43,29,47,34,50,40,49,46,46,51,42,53,35,54);
  fill(gold,44,31,47,35,49,41,48,46,46,49,44,51,45,45);
  path(lemon,47,36,49,40,49,43);
  edge(mahogany,14,36,22,29,33,25,41,27,45,31,46,36,44,42,41,47,36,51,31,53,
    25,53,19,50,15,45);
  fill(cocoa,17,41,27,35,40,27,44,32,45,37,43,43,39,47,34,50,29,52,22,50);
  fill(brown,37,32,42,29,44,33,44,38,42,43,39,46,41,40);
  path('#a16a42',42,31,44,34,44,37);

  // Soft points of the honey-coloured ruff break the dark band.
  edge(ochre,10,35,15,25,32,21,37,26,40,30,42,34,40,36,41,40,37,41,35,45,
    31,45,28,49,23,47,19,48,17,46,14,47,13,44,11,45);
  fill(amber,11,35,23,26,36,26,41,33,39,35,40,39,36,40,35,44,31,44,28,48,23,46,19,47,16,44,14,46,12,42);
  fill(honey,22,38,37,29,40,32,38,36,39,39,35,39,34,43,31,42,29,45,23,44);
  path(gold,39,32,40,34,38,36,39,38);

  // Antennae, one laid back in the breeze.
  edge(cocoa,12,16,11,11,8,7,5,7,3,5,3,3,6,2,9,3,12,6,14,11,15,15);
  fill(brown,4,4,6,3,9,4,11,7,8,6,5,6);
  path('#bb7850',5,4,7,4);
  edge(cocoa,26,15,27,11,27,8,25,7,24,5,26,3,29,3,31,5,31,10,29,15);
  fill(brown,25,5,27,4,29,4,30,6,28,7,26,7);
  path('#c28050',26,5,28,4);

  // Wide, tilted face. Most of the light sits over the far brow.
  edge(ochre,1,26,3,21,7,17,12,14,18,12,24,12,30,14,35,18,38,23,39,29,
    38,34,35,38,30,41,23,43,16,43,10,41,5,38,2,34,1,30);
  fill(amber,2,26,6,19,14,14,23,13,31,16,36,21,38,27,38,33,34,38,28,41,20,42,12,41,6,37,3,33);
  fill(honey,2,26,5,20,13,15,21,13,28,14,34,18,37,25,37,32,34,37,28,40,20,41,13,40,6,36,3,32);
  fill(gold,2,26,5,20,12,15,19,13,25,13,31,16,35,22,36,29,34,34,29,38,21,39,13,38,6,35,3,31);
  fill(lemon,4,23,9,17,15,14,23,13,28,15,32,19,27,17,20,17,11,20);
  path(butter,5,22,9,18,15,15,20,14,24,14);
  path(white,10,18,14,16,17,15);
  path(amber,6,37,11,40,17,41);
  // Large dark eyes, with the smaller eye just around the curve.
  rect(ctx,6,21,3,8,ink);
  rect(ctx,5,22,5,6,ink);
  rect(ctx,4,23,6,4,ink);
  rect(ctx,6,23,2,2,white);
  px(ctx,6,25,white);
  rect(ctx,7,27,2,1,'#663d3b');
  rect(ctx,20,23,3,9,ink);
  rect(ctx,19,24,5,7,ink);
  rect(ctx,18,25,7,5,ink);
  rect(ctx,20,25,2,3,white);
  rect(ctx,21,29,3,1,'#663d3b');
  path(cocoa,11,30,12,32,14,33,16,31);
  path(cocoa,11,31,12,33,15,33,16,32);
  rect(ctx,11,30,1,2,cocoa);

  // Raised hands and the two closest feet, turned inward.
  edge(cocoa,14,43,15,42,16,43,16,45,14,48,12,48,12,46);
  path(brown,13,46,15,44);
  edge(cocoa,18,43,20,43,22,46,24,47,26,47,24,49,21,48,18,45);
  path(brown,19,44,20,45,21,47,23,48);
  path(ink,35,51,35,56,32,60,29,61);
  path(cocoa,36,51,36,56,33,60,30,61);
  edge(cocoa,30,58,33,57,34,58,32,61,29,62,28,61);
  path('#ab6749',29,61,32,58);
  path(ink,39,52,41,56,39,59);
  path(cocoa,40,52,42,56,40,59);
  edge(cocoa,39,57,41,56,42,57,40,60,38,60);
}

function drawRat(ctx) {
  const ink='#271f34', coal='#433853', dusk='#615572', ash='#81748f', fur='#a193aa', shine='#cbbbd1';
  const wine='#773f60', rose='#c9677b', salmon='#f39691', peach='#ffbbab', pink='#ffdfc4', white='#fff8ec';
  const { fill, path } = pixelBrush(ctx);
  ellipse(ctx,30,54,23,3,'rgba(18,11,31,.46)');
  ellipse(ctx,31,56,8,2,'rgba(18,11,31,.42)');

  // The tail flicks up behind the haunch, thinning to a turned tip.
  fill(ink,43,36,52,35,58,31,58,29,53,25,51,20,52,14,54,12,
    56,20,60,24,63,27,63,34,59,38,51,42,44,43);
  fill(rose,45,36,53,35,59,31,59,29,54,24,52,20,53,16,55,21,62,28,62,34,58,37,49,41,44,41);
  path(salmon,53,14,53,20,55,24,60,29,60,32,57,36,50,39);
  path(salmon,52,15,52,20,55,24,59,28);
  line(ctx,52,20,55,25,rose);
  line(ctx,56,24,59,27,salmon);
  path(peach,47,37,54,36,59,33,61,31,61,29,59,26,55,23,54,18);
  path(pink,53,15,53,19);
  path(salmon,53,38,59,35,61,33,61,31);
  line(ctx,60,28,57,25,peach);

  const paw=(x,y)=>{
    fill(ink,x-5,y,x-2,y-4,x+3,y-4,x+5,y-1,x+5,y+2,x+2,y+4,x-3,y+4,x-5,y+2);
    for(const [dx,dy] of [[-3,0],[0,1],[3,0]]){
      const a=x+dx,b=y+dy;
      rect(ctx,a-1,b-2,3,5,wine);
      rect(ctx,a-1,b-2,3,4,rose);
      rect(ctx,a,b-2,2,3,salmon);
      rect(ctx,a-1,b-1,2,3,salmon);
      line(ctx,a,b-1,a-1,b,peach);
      px(ctx,a,b,peach);
    }
  };
  // The far forefoot is already swinging forward.
  fill(ink,16,35,24,38,24,46,21,50,15,49);
  fill(dusk,17,37,23,39,22,46,17,48);
  paw(18,49);

  // Rounded back with a thick bent hind leg and a pale strip of belly.
  fill(ink,15,25,22,17,31,12,40,11,46,13,51,18,54,26,54,35,
    52,43,44,47,39,44,32,47,24,46,17,43);
  fill(dusk,18,26,27,16,34,13,41,12,47,15,51,21,53,29,52,40,
    48,43,39,40,33,44,20,43);
  fill(ash,25,21,31,14,40,12,46,14,50,20,52,27,48,23,42,21,36,22,32,30);
  fill(fur,29,18,35,13,42,13,47,16,49,20,42,17,37,17);
  path(shine,35,13,41,13,45,15);
  path(fur,48,20,50,23,50,25);
  fill('#ab887f',15,38,24,39,32,44,31,46,22,44,17,42);
  fill('#e7c7af',16,40,21,40,27,44,20,43);
  fill(coal,39,39,41,30,44,28,42,35,45,39,51,40,51,44,45,45);
  fill(ash,40,33,42,27,47,24,51,26,52,31,50,37,47,39,43,38);
  path(fur,43,28,46,26,49,26);
  line(ctx,46,27,47,27,fur);
  paw(46,45);

  // Near shoulder and the planted paw cast a shadow below the cheek.
  fill(ink,23,35,29,29,36,26,41,33,40,41,37,51,29,54,27,46);
  fill(dusk,24,35,33,27,38,30,40,35,38,42,36,51,30,51,28,44);
  fill(ash,33,31,36,29,39,33,39,38,36,44,34,49,32,49,33,42);
  fill(coal,25,39,32,35,30,44,31,50,29,47);
  paw(32,54);

  // Far ear turned edge-on.
  fill(ink,8,20,6,15,7,10,10,6,14,5,17,8,18,15,15,19);
  fill(fur,9,19,7,14,8,10,11,7,14,6,16,9,17,15);
  fill(rose,10,18,9,12,11,9,14,8,15,13,14,17);
  fill(peach,9,15,9,12,12,9,14,9,13,14,10,17);

  // Rounded muzzle, slight upward smile, two separate incisors.
  fill(ink,2,32,3,24,8,18,14,15,21,14,29,16,34,22,36,29,34,36,
    29,41,20,43,11,43,5,40,2,37);
  fill(dusk,3,32,4,24,9,18,17,15,25,16,31,19,35,27,34,34,29,39,
    21,42,10,41,4,38);
  fill(ash,4,28,6,22,11,18,18,15,25,16,31,21,33,28,31,35,25,37,
    21,35,14,39,7,39,3,35);
  fill(fur,4,27,10,19,17,16,25,17,28,20,23,22,16,24,13,29,11,34,5,35);
  path(shine,8,22,14,18,20,17,22,17);
  line(ctx,12,20,16,18,shine);
  // The two small teeth sit behind the curved lip, sharing a narrow ivory seam.
  fill('#e2cbaf',7,38,14,38,14,43,13,44,7,44);
  fill(white,7,38,10,38,10,43,9,44,8,44,7,43);
  fill(white,11,38,14,38,14,43,13,44,11,44);
  fill(dusk,7,38,16,38,16,41,12,41,10,40,8,40,7,41);
  fill(fur,4,34,10,31,15,32,19,35,17,37,10,39,5,38);
  line(ctx,5,38,6,39,coal);
  path(coal,15,40,16,40,22,38,24,36);
  line(ctx,23,36,25,36,coal);

  // A broad pink cup with a lit folded rim sits forward of the neck.
  fill(coal,24,20,25,14,29,9,34,7,38,8,41,12,41,17,38,21,32,24,28,23);
  fill(fur,25,19,26,14,30,10,35,8,38,9,40,13,40,17,37,21,31,23);
  fill(rose,27,19,28,14,32,11,36,10,39,13,38,18,34,21,30,22);
  fill(salmon,28,19,29,15,32,13,37,12,38,16,35,20,30,22);
  fill(peach,30,20,33,16,37,14,37,17,34,20);
  path(shine,25,17,27,13,31,10,35,9);
  path(ash,25,19,29,22,31,22);

  // Dark glass eyes and a rounded, wet nose.
  for(const [x,y,r] of [[5,27,3],[21,28,4]]){
    ellipse(ctx,x,y+1,r,r+1,fur);
    ellipse(ctx,x,y,r,r+1,ink);
    ellipse(ctx,x,y,r-1,r,'#211a2d');
    line(ctx,x,y+r-1,x+1,y+r-2,dusk);
    rect(ctx,x-2,y-2,2,2,white);
    rect(ctx,x-1,y-1,2,2,white);
    px(ctx,x,y-2,white);
  }
  fill(wine,3,34,5,31,10,31,13,33,12,37,8,39,5,38);
  fill(salmon,4,34,6,32,10,32,12,34,11,36,8,38,5,36);
  fill(peach,4,34,6,32,10,32,11,34,9,36,6,36);
  rect(ctx,5,33,3,2,pink);
  rect(ctx,6,33,2,1,white);
  line(ctx,15,31,16,30,shine);
}

function drawFrog(ctx) {
  const ink='#133440', dark='#206071', teal='#2b808b', sea='#45a7a9', jade='#62c0b9', mint='#95e5cd';
  const shell='#b1c7b7', cream='#eee8ce', ivory='#fff7dd', peach='#ffb277', coral='#eb8e8d', gold='#dc8d46';
  const { fill } = pixelBrush(ctx);
  ellipse(ctx,32,54,28,3,'rgba(0,0,0,.4)');

  // Flared toes. The two front feet turn out in opposite directions.
  function toes(tips) {
    for (const [x,y] of tips) {
      ellipse(ctx,x,y,2,2,ink);
      rect(ctx,x-1,y-1,3,3,gold);
      rect(ctx,x-1,y-1,3,2,peach);
      px(ctx,x-1,y-1,ivory);
    }
  }
  fill(ink,11,30,23,33,18,45,16,52,2,51,2,47,7,43);
  fill(teal,11,34,20,36,15,49,13,51,4,50,5,47,9,43);
  fill(sea,10,38,14,38,11,45,6,49,4,48,9,43);
  toes([[3,48],[7,51],[13,51]]);

  // The haunch is folded high against a darker blue-green saddle.
  fill(ink,22,12,35,10,43,13,52,19,58,26,61,34,58,43,62,49,59,52,49,52,45,48,44,44,36,38,18,37);
  fill(dark,25,13,36,12,43,15,51,20,57,28,59,35,56,43,60,49,54,50,48,48,45,41,34,39);
  fill(teal,36,13,45,16,52,22,57,30,52,28,43,27,39,22);
  fill(sea,43,29,48,26,55,28,59,34,56,42,58,47,52,46,48,40,40,38);
  fill(jade,45,30,49,27,54,28,57,32,53,30,50,31,46,35);
  fill(teal,45,36,52,37,56,34,54,41,58,48,53,49,48,44,47,40,41,39);
  fill(shell,36,40,44,37,51,39,45,42);
  toes([[51,50],[56,52],[60,48]]);
  for (const [x,y] of [[46,22],[51,25],[49,20]]) {
    rect(ctx,x,y,2,2,dark);px(ctx,x,y+2,sea);
  }

  // The pale lower jaw meets the cheeks in a single continuous curve.
  fill(ink,3,25,7,18,13,12,21,10,31,11,39,14,45,19,48,28,
    46,35,40,41,31,42,16,42,7,39,2,36,1,31);
  fill(shell,4,29,43,27,46,34,39,40,31,41,17,41,8,39,3,36);
  fill(cream,3,30,45,30,42,36,34,39,26,40,16,40,8,38,3,35);
  fill(ivory,3,31,44,30,40,35,34,37,26,39,15,39,8,36,3,34);
  fill(sea,3,26,10,17,15,13,21,12,31,12,41,16,46,24,46,30,41,34,34,36,26,37,15,37,8,35,3,32);
  fill(jade,3,26,9,19,16,17,23,17,33,16,41,20,43,27,41,32,35,35,26,37,15,37,8,35,3,32);
  fill(teal,12,13,22,11,34,12,32,17,23,19,18,18);
  fill(mint,7,23,13,18,19,19,13,20,10,23);
  line(ctx,6,25,8,23,mint);
  ellipse(ctx,6,29,2,2,coral);
  ellipse(ctx,36,29,4,2,coral);
  rect(ctx,34,28,3,1,'#ffbbb0');
  rect(ctx,14,26,2,1,teal);rect(ctx,22,26,2,1,teal);

  // Shallow eye ridges blend into the forehead. The far eye turns away.
  fill(ink,5,21,6,13,9,10,14,9,18,11,19,14);
  fill(jade,6,21,7,14,10,11,15,11,18,13,18,17,14,20);
  line(ctx,9,12,14,11,mint);
  ellipse(ctx,9,16,3,4,'#232338');
  rect(ctx,8,14,2,2,'#fff');px(ctx,9,13,'#fff');px(ctx,10,17,'#fff5f3');

  fill(ink,25,15,27,11,30,8,36,8,40,11,42,17,39,21,29,20);
  fill(sea,26,17,29,11,32,9,36,9,39,12,41,17,39,21,31,22);
  fill(jade,25,17,29,12,32,10,36,10,39,13,40,19,37,22,27,22);
  line(ctx,28,13,32,10,mint);rect(ctx,32,10,4,1,mint);
  ellipse(ctx,33,15,4,5,'#212136');
  ellipse(ctx,33,14,3,3,'#343047');
  rect(ctx,30,13,3,2,'#fff');rect(ctx,31,12,2,1,'#fff');
  rect(ctx,34,16,2,2,'#fff5f3');

  // Curled wrist in front, with golden pads planted on the ground.
  fill(ink,41,34,47,31,50,38,47,49,50,55,44,58,33,57,31,53,37,48,37,41);
  fill(teal,42,34,46,32,48,38,45,49,49,54,43,56,34,55,34,53,39,48,40,40);
  fill(sea,41,36,46,32,46,41,43,49,45,52,39,52,41,46);
  fill(jade,40,38,44,35,43,42,40,47);
  fill(sea,39,49,43,51,46,53,42,55,36,54);
  toes([[33,53],[38,56],[44,57],[49,55]]);
}

function drawSnail(ctx) {
  const ink='#183a2b', pine='#315631', fir='#476f36', moss='#779038', olive='#a0b548';
  const lime='#bbcf5c', lemon='#d8e578', cream='#f6ecaa', straw='#d6cf89', gold='#a9a063';
  const deep='#286645', green='#438a49', leaf='#55a156', spring='#71bc64', mint='#a6d97a';
  const { fill, path } = pixelBrush(ctx);
  ellipse(ctx,39,58,19,3,'rgba(14,19,28,.42)');

  // A low, continuous foot rises around the shell. The cream underside rolls under it.
  fill(ink,12,40,24,33,39,32,55,37,59,43,59,48,57,52,52,55,44,58,
    38,60,31,59,26,57,22,54,17,47);
  fill(deep,16,41,24,35,40,34,56,41,58,46,57,50,53,53,45,56,35,59,27,56);
  fill(green,26,40,34,36,42,36,53,42,56,47,54,51,47,54,37,56);
  fill(leaf,30,40,35,37,40,37,46,40,50,47,44,49,35,47);
  fill(gold,13,39,23,38,37,49,43,54,52,53,47,56,38,59,31,58,24,55);
  fill(straw,13,40,24,41,34,47,40,53,45,55,40,57,34,58,27,56,22,52);
  fill(cream,14,41,23,42,30,45,34,51,40,56,35,56,28,54,23,51);

  // The broad shell is seen side-on. The outer turns curve back under the last stripe.
  fill(ink,24,20,25,15,27,11,31,7,36,4,41,3,48,3,53,4,58,7,61,11,
    63,17,63,31,62,36,60,41,57,46,53,49,49,49,45,47,42,44,43,41,
    40,37,34,36,29,34,25,30);
  fill(moss,25,21,26,15,29,10,33,7,39,5,47,4,53,5,58,9,61,14,62,20,
    62,31,60,38,57,44,53,48,49,48,43,44,45,41,41,37,37,36,29,32);
  fill(fir,46,6,53,5,58,9,60,14,59,18,54,21,47,21);
  fill(pine,55,8,58,10,60,14,59,17,55,19,50,20,56,14);
  fill(olive,52,20,58,17,61,14,62,20,62,24,56,25,52,24);
  path(lime,55,20,59,18,61,16);
  fill(fir,51,24,62,21,62,30,54,28);
  fill(pine,52,25,57,23,56,28,52,29);
  fill(olive,51,28,57,29,62,31,60,38,54,34,50,32);
  path(lime,55,30,58,31,61,32);
  fill(fir,50,32,56,35,60,39,57,44,50,40,46,35);
  fill(pine,48,34,54,37,57,41,55,44,49,42,46,36);
  fill(olive,40,35,49,34,53,39,55,43,53,47,49,48,43,44,45,41);
  fill(lime,42,35,46,35,51,41,49,44,46,46,43,44,45,41);

  // Broad alternating bands narrow at the centre of the coil.
  fill(pine,25,18,30,10,46,12,53,19,55,26,53,32,49,35,44,37,36,36,28,33,25,28);
  fill(fir,25,19,27,13,35,9,45,11,50,15,53,21,53,27,47,30,30,29,25,24);
  fill(olive,26,16,28,11,32,8,37,5,42,4,47,4,52,5,56,8,57,13,54,17,
    53,20,50,16,46,14,39,12,32,12,28,14);
  fill(lime,28,13,32,8,38,5,47,4,51,6,54,9,55,12,51,15,45,12,37,11,32,11);
  fill(lemon,30,11,33,8,39,5,46,5,50,7,41,7,36,9);
  path(cream,33,8,38,6,43,5);
  path(moss,28,15,33,13,37,13,41,14);
  fill(pine,48,15,51,17,54,22,53,27,49,28,50,23);
  fill(olive,25,23,35,24,44,25,50,25,53,24,52,29,48,32,40,32,31,31,25,29);
  fill(lime,25,23,35,24,45,25,41,28,31,27,25,26);
  path(lemon,26,23,33,24,39,25);
  path(ink,50,17,53,21,54,25,54,28);
  path(moss,51,21,53,25,52,29,49,32,45,33);
  path(lime,55,23,56,22,60,21);
  fill(pine,31,32,40,32,47,32,51,31,48,35,43,37,36,36);
  path(ink,33,35,39,36,46,36,50,34,53,31,54,28);
  fill(deep,37,38,41,38,45,41,42,45,47,48,45,49,38,45);
  path(pine,41,37,45,41,43,44,48,48);

  // The neck passes in front of the lower rim and turns smoothly into the body.
  fill(ink,2,28,5,24,10,21,16,20,21,21,26,24,30,29,34,37,36,41,
    29,42,23,42,19,43,12,42,6,40,3,36,2,33);
  fill(green,3,29,7,24,13,21,18,21,23,23,27,26,31,32,36,41,40,46,46,51,
    51,52,43,55,38,54,34,51,32,47,29,49,26,45,23,46,20,44,14,43,8,40,4,36);
  fill(leaf,3,29,7,24,13,21,18,21,24,24,29,30,32,36,37,45,34,44,
    29,39,27,36,24,40,19,42,13,42,7,39,4,35);
  fill(spring,4,29,8,24,13,22,18,22,23,25,25,29,24,34,20,38,13,40,8,39,4,35);
  path(mint,8,25,12,23,17,22,20,23);
  path(spring,24,25,28,30,32,38);
  path(green,26,34,24,38,21,40);
  fill(leaf,32,39,34,37,39,38,43,41,41,44,39,45,37,45);
  fill(green,32,37,35,40,39,44,42,46,45,48,45,51,40,49,36,45);
  path(leaf,32,36,36,43,41,48);
  path(green,35,40,40,45,44,47);
  line(ctx,41,43,43,43,deep);

  // Small glass eyes and a short, upward smile.
  for(const [x,y,r] of [[5,28,2],[15,29,3]]){
    rect(ctx,x-r+1,y-2,2*r-1,6,green);
    rect(ctx,x-r,y-1,2*r+1,3,'#14201e');
    rect(ctx,x-1,y-3,3,7,'#14201e');
    rect(ctx,x-r+1,y-2,2*r-1,5,'#101418');
    rect(ctx,x-1,y-2,2,2,'#fff9e9');
    px(ctx,x+1,y+1,'#444453');
  }
  path('#552131',7,35,9,36,11,36,13,35);
  path('#552131',7,36,9,37,11,37,13,36);
  line(ctx,9,37,11,37,'#732e39');
  line(ctx,13,35,15,35,mint);
}

function drawHippo(ctx) {
  const ink='#30253e', deep='#51436a', shade='#71618e', lilac='#9383b1', light='#b6a5d2', rim='#ddc8e9';
  const mulberry='#78405c', dark='#ac627e', rose='#d8879f', pink='#e99fb2', blush='#ffbbbe';
  const pearl='#fff2d4', bone='#dcc7ac', ivory='#fffcf0', plum='#241e32';
  const { fill } = pixelBrush(ctx);
  ellipse(ctx,33,56,27,3,'rgba(0,0,0,0.40)');

  // A low, barrel-shaped body above four squat feet.
  fill(ink,12,40,50,36,53,50,48,53,39,53,37,49,25,48,24,54,20,56,11,55,10,53);
  fill(shade,14,45,23,45,22,54,12,54);
  fill(bone,13,54,14,52,16,52,16,54);fill(bone,18,54,19,52,21,52,21,54);
  fill(ink,20,23,27,14,35,10,44,9,51,11,58,17,62,25,63,33,61,41,
    62,50,59,53,49,53,46,49,29,49,23,44);
  fill(shade,21,25,30,15,37,11,45,11,51,13,57,19,60,25,61,33,59,41,
    60,50,57,51,50,51,47,46,33,47);
  fill(lilac,27,18,35,12,44,10,50,12,57,18,60,26,60,33,56,38,47,40,37,34);
  fill(light,31,16,37,12,44,10,50,12,56,18,49,15,42,14,37,16);
  fill(deep,44,38,52,40,58,37,56,41,55,50,50,51,46,46,37,47);
  fill(lilac,55,42,59,40,60,48,57,49);
  for (const x of [55,59]) fill(bone,x-2,51,x-1,49,x+1,49,x+1,51);

  // Near shoulder curves into the planted foreleg.
  fill(ink,29,40,48,32,52,37,51,46,53,53,51,57,36,57,33,55);
  fill(shade,31,40,47,31,51,36,49,46,51,53,50,55,36,55);
  fill(lilac,38,36,43,28,47,28,50,32,51,38,48,44,48,50,50,53,42,53);
  fill(light,45,31,47,30,49,33,49,40,47,43,47,36);
  fill(deep,36,44,44,35,45,42,42,49,38,52,35,52);
  for (const x of [39,44,49]) {
    fill(bone,x-2,55,x-1,52,x+1,52,x+2,55);
    rect(ctx,x-1,52,2,1,pearl);
  }

  // Just the tips of the ears peek above the brow.
  disc(ctx,17,11,4,ink);disc(ctx,17,11,3,lilac);disc(ctx,17,11,2,rose);
  fill(ink,10,23,12,16,18,12,23,10,32,11,38,14,38,23,22,30);
  fill(shade,34,13,39,15,44,20,47,29,46,36,40,43,24,31);
  fill(lilac,11,24,14,16,21,12,26,11,32,12,37,15,42,21,45,29,44,36,38,40,22,35);
  fill(light,13,20,16,15,22,12,28,12,34,14,26,14,21,17);
  fill(shade,33,22,37,20,41,24,44,31,43,38,36,40);
  fill(deep,37,25,43,29,46,37,42,43,40,34);
  line(ctx,39,19,43,23,light);
  ellipse(ctx,38,14,5,5,ink);ellipse(ctx,38,14,4,4,lilac);
  ellipse(ctx,38,14,3,3,dark);ellipse(ctx,38,13,2,2,pink);px(ctx,37,12,blush);
  for (const [x,y] of [[14,17],[31,19]]) {
    ellipse(ctx,x,y,5,5,shade);
    ellipse(ctx,x,y-1,5,4,light);
    disc(ctx,x-1,y,4,plum);
    rect(ctx,x-3,y-2,3,2,ivory);
    rect(ctx,x-2,y-3,2,2,ivory);px(ctx,x-3,y,ivory);px(ctx,x+1,y+2,rim);
  }

  // Broad pink muzzle. Its unbroken lower contour sits forward of the feet.
  fill(ink,1,33,4,27,10,23,17,20,25,21,35,24,41,29,44,35,43,41,
    40,46,35,50,29,52,20,52,11,50,5,47,2,43);
  fill(dark,3,33,6,28,12,24,19,22,27,23,36,26,41,31,42,36,41,42,
    38,46,34,49,29,50,20,50,12,48,6,45,4,42);
  fill(rose,3,33,7,27,15,23,22,22,31,24,38,28,41,32,40,41,36,46,30,48,19,48,9,45,4,41);
  fill(pink,3,32,7,27,15,23,23,22,30,24,36,28,39,33,38,38,31,40,18,39,5,36);
  fill(blush,5,31,9,26,16,23,23,23,16,25,11,27,7,31);
  for (const [x,y] of [[12,27],[25,29]]) {
    rect(ctx,x-2,y-1,4,1,blush);
    rect(ctx,x-1,y,3,2,mulberry);rect(ctx,x,y,2,1,ink);
  }
  fill(mulberry,2,36,11,38,27,40,36,40,43,36,42,40,37,43,26,43,12,41,4,39);
  line(ctx,3,36,16,39,ink);line(ctx,16,39,29,41,ink);rect(ctx,29,41,8,1,ink);line(ctx,37,41,42,38,ink);
  line(ctx,12,42,26,44,pink);

  // Warm ivory tusks growing up from the lower lip.
  fill(dark,3,38,5,36,10,42,9,44,6,44);
  fill(bone,4,37,5,34,7,35,8,39,10,42,7,43,4,41);
  fill(pearl,5,35,6,34,7,38,8,41,5,40);
  fill(dark,30,44,32,40,36,40,37,45,35,47,32,47);
  fill(bone,30,44,33,37,35,37,36,44,35,46,32,46);
  fill(pearl,31,43,33,37,35,37,35,42,34,44);
  rect(ctx,33,37,2,2,ivory);
}

function drawLion(ctx) {
  const ink='#411e2b', shade='#662638', wine='#88312a', rust='#ad4226', copper='#d75b27';
  const flame='#f78b32', peach='#ffb84b', fur='#df913c', tawny='#ad5d2e', gold='#ffc454';
  const light='#ffe58b', cream='#ffefb5', blush='#ef8954', pink='#ffc892', coal='#351c26';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,34,59,21,2,'rgba(22,12,20,.42)');
  ellipse(ctx,45,53,15,2,'rgba(22,12,20,.24)');

  // Tail arches over the haunch. The long tuft folds back over the tip.
  edge(tawny,49,27,54,21,56,15,55,12,59,12,59,19,57,24,54,29);
  path(gold,53,25,57,18,57,14);
  edge(rust,52,11,54,6,58,3,61,9,61,12,58,16,54,15);
  fill(copper,53,11,55,7,58,5,60,9,58,13,55,14);
  fill(flame,53,11,55,7,58,5,57,10);
  path(peach,54,10,56,7);
  fill(wine,55,14,59,11,61,9,60,13,58,15);

  // Distant paws flank the weight-bearing leg.
  edge(tawny,39,33,51,36,46,42,45,46,47,48,46,51,37,51,36,49,39,45);
  fill(rust,39,39,46,37,43,45,39,47);
  fill(fur,37,50,38,48,42,47,45,49,44,50);
  path(pink,38,49,38,50);
  path(pink,41,49,41,50);
  edge(tawny,12,39,23,42,21,52,19,55,11,55,9,53,10,50,13,48);
  fill(fur,14,45,19,46,18,51,12,53);
  fill(gold,10,53,12,50,17,50,19,52,18,54,11,54);
  for(const x of [11,14,17]) path(cream,x,52,x,53);

  // Sunlit loin, big bent knee and grounded far-right paw.
  edge(tawny,31,17,42,16,50,18,56,22,59,29,59,34,57,40,56,47,58,50,
    57,53,54,54,47,54,45,52,45,49,48,46,47,41,44,37,32,39);
  fill(fur,38,18,47,18,54,21,58,27,58,35,55,42,55,47,50,48,48,40,44,35,36,36);
  fill(gold,37,18,46,17,54,22,57,26,55,30,55,36,52,39,48,36,47,31,41,29);
  fill(light,43,18,48,18,54,22,55,25,52,23,46,22);
  fill(tawny,40,29,48,30,53,37,57,37,55,41,50,41,46,37,40,36);
  fill(rust,39,31,45,33,48,39,40,37);
  path(fur,49,42,50,47);
  fill(fur,46,51,48,48,53,47,57,49,57,52,54,53,47,53);
  fill(gold,46,52,48,49,52,48,55,49,52,51,51,53);
  for(const x of [47,50,53]) rect(ctx,x,51,2,2,cream);

  // Nearest paw steps out of the ruff.
  edge(tawny,22,40,37,38,36,48,33,52,34,57,32,60,21,60,19,58,20,54,24,51);
  fill(fur,24,43,33,43,32,49,29,54,25,54);
  fill(gold,26,46,30,47,28,52,25,54);
  fill(fur,20,58,22,54,27,52,32,53,33,57,31,59,22,59);
  fill(gold,20,57,22,54,27,53,31,54,29,57,27,59,22,59);
  path(light,21,56,24,54,27,54);
  for(const x of [21,25,29]) rect(ctx,x,57,2,2,cream);

  // A radiating ruff: darker tips behind, warm copper planes around the face.
  edge(wine,5,31,2,24,6,21,3,12,11,14,14,4,21,11,30,2,31,11,43,7,40,16,50,15,
    43,24,51,29,42,32,46,41,38,39,38,48,30,45,25,51,19,46,13,49,12,43,5,43,7,37,2,35);
  fill(shade,8,35,22,38,32,33,41,31,45,40,37,38,37,47,30,44,25,50,20,45,14,48,14,40);
  fill(rust,4,13,12,16,14,6,22,13,29,4,30,13,41,8,39,17,48,16,40,25,29,30,24,43,8,38);
  fill(copper,4,13,11,15,12,20);
  fill(flame,12,15,14,6,20,15);
  fill(copper,14,7,22,13,27,8,26,16,20,19);
  fill(flame,19,14,29,4,26,14,24,18);
  fill(peach,20,14,28,6,24,13);
  fill(rust,29,6,30,18,35,12,41,9,38,20,30,22,25,17);
  fill(copper,29,15,41,9,33,19);
  fill(wine,34,20,38,15,38,18,49,16,41,23,33,26);
  fill(copper,35,22,40,18,47,17,40,21);
  fill(rust,32,23,42,24,49,29,38,30,32,33);
  fill(copper,32,22,42,24,46,27,35,26);
  fill(wine,35,28,42,30,48,29,39,33,35,33);
  fill(rust,30,32,39,30,45,40,38,36,31,39);
  fill(copper,31,31,39,31,42,36,35,34,30,35);
  fill(wine,28,39,34,35,38,40,37,46,29,42);
  fill(rust,29,38,34,36,36,44);
  fill(rust,19,41,29,38,32,44,28,43,25,49);
  fill(copper,21,41,28,39,25,46);
  fill(wine,12,41,20,40,15,45);
  fill(rust,6,42,9,37,16,40);
  fill(copper,9,14,19,14,24,12,31,20,12,33,6,24);
  fill(flame,10,15,15,12,21,16,28,13,25,21,17,22);
  fill(rust,29,17,39,15,34,25,41,27,34,30,37,35,28,38);
  fill(copper,30,20,37,17,32,24,38,26,34,28,33,26);
  path(flame,32,23,39,24,43,26);
  path(flame,34,31,38,32,41,35);
  path(rust,28,35,33,39,36,45);
  path(flame,31,14,35,12,38,11);

  // Round ears under the crown.
  edge(fur,5,21,4,17,6,14,9,14,12,18,9,23);
  fill(pink,6,21,5,17,7,15,10,17,10,21);
  edge(fur,25,18,29,14,33,14,36,18,35,22,32,24,27,23);
  fill(gold,26,19,29,15,33,15,35,18,34,21,32,23);
  fill(blush,28,19,30,17,33,17,34,19,32,22);
  path(pink,29,18,31,17,33,18);

  // Flat brow ridges, angular eyes and a broad cream muzzle.
  edge(tawny,2,30,4,23,8,18,14,15,21,15,27,18,31,22,34,30,33,35,29,39,
    23,41,14,42,7,39,3,36);
  fill(fur,3,30,5,23,9,18,15,16,22,16,28,20,32,26,33,33,29,37,23,39,9,39,4,35);
  fill(gold,3,30,6,22,10,18,16,16,22,16,28,20,30,25,27,30,24,37,9,37,4,34);
  fill(light,5,26,9,20,15,17,22,17,25,19,18,19,12,22,8,26);
  fill(fur,12,28,16,20,19,26,23,28,19,33,12,32);
  fill(blush,4,29,8,28,8,32,4,32);
  fill(blush,24,30,29,29,31,32,24,32);
  fill(tawny,6,21,14,23,12,27);
  fill(tawny,18,24,27,22,22,28);
  fill(coal,6,21,14,23,12,26,9,26);
  rect(ctx,9,23,4,3,coal);
  fill(coal,18,24,28,22,23,28,20,27);
  rect(ctx,20,24,5,3,coal);
  path(coal,7,22,12,23);
  path(coal,18,24,27,22);
  rect(ctx,9,23,2,2,'#bf6b3f');
  rect(ctx,22,24,2,2,'#bf6b3f');
  px(ctx,9,23,light);
  px(ctx,22,24,light);

  fill(tawny,5,33,13,30,22,31,25,36,21,41,11,41,6,39);
  fill(pink,6,36,12,34,23,35,22,39,18,41,11,41,7,39);
  fill(cream,6,35,14,33,22,35,20,39,14,40,9,39);
  fill(light,4,33,7,29,13,28,18,29,21,31,23,35,20,38,12,37,8,36);
  fill(cream,4,33,7,30,12,29,13,33,9,36,6,35);
  fill(cream,13,33,16,29,21,31,22,34,19,36,15,36);
  path(ink,5,35,9,37,12,37,14,36,17,37,21,37,23,35);
  path(ink,14,33,14,36);
  fill(coal,10,30,12,28,16,28,19,30,16,33,13,33);
  rect(ctx,12,29,5,3,shade);
  path('#db765c',12,30,13,29,15,29);
}

function drawDino(ctx) {
  const outline='#193c39', pine='#26654c', fern='#39865e', jade='#50a86e', green='#6bc483', leaf='#8fdb99';
  const umber='#9a794e', sand='#c6a876', oat='#e9ce95', cream='#ffedc2', ink='#251e2b';
  const { fill, path } = pixelBrush(ctx);
  ellipse(ctx,35,55,15,3,'rgba(9,26,25,.24)');
  ellipse(ctx,38,59,9,1,'rgba(9,26,25,.35)');

  // Far foot set a pace behind the other. A tiny arm peeks past the throat.
  fill(fern,26,37,34,40,31,45,35,51,33,53,25,53,25,51,29,48,24,43);
  fill(jade,26,37,30,40,28,44,31,48,28,47,25,43);
  fill(green,25,52,29,48,33,49,31,52);
  path(outline,26,36,24,42,25,45,28,48,25,50,24,53,29,53,34,52,34,49,31,45,32,42);
  fill(cream,24,53,26,50,28,53);
  fill(oat,27,53,29,51,31,53);
  fill(fern,17,31,21,28,24,31,22,33,19,34);
  path(outline,21,28,17,31,18,34,23,32);
  path(cream,17,32,18,33);

  // Low burnt-orange scales, stepping down in size along the neck.
  fill('#ac4828',13,9,16,5,19,5,21,6,23,5,27,7,28,9,30,9,32,12,32,14,34,15,35,18,37,20,38,23,24,16);
  path('#713923',13,9,16,5,19,5,21,6,23,5,27,7,28,9,30,9,32,12,32,14,34,15,35,18,37,20,38,23);
  fill('#ef7739',14,9,17,6,19,6,20,8,17,10);
  fill('#db632f',20,8,23,6,26,7,27,10);
  fill('#db632f',28,10,30,10,32,14);
  path('#db632f',33,16,35,19);
  path('#f69a48',16,7,17,6,19,6);

  // One contour from the forehead down the back to the tapered tail.
  fill(fern,2,21,3,16,7,14,10,14,13,10,15,8,21,8,27,10,31,14,36,21,43,24,
    50,29,59,40,63,39,60,44,57,45,52,45,45,43,36,42,29,41,21,31,18,27,6,28);
  fill(jade,3,21,4,16,7,14,11,14,13,9,19,8,25,10,29,15,35,24,42,27,
    52,34,57,40,61,40,59,43,53,44,44,41,34,40,20,29,9,27);
  fill(green,2,21,3,17,7,14,11,14,12,10,16,8,20,9,24,13,26,20,20,24,9,25);
  fill(leaf,3,17,7,14,11,14,13,10,16,9,20,9,20,10,14,12,13,15,8,15);
  fill(jade,7,15,12,14,16,17,17,23,10,24,10,19);
  fill(green,8,15,12,14,16,17,16,20,13,17);
  fill(pine,38,22,41,24,43,27,43,32,39,30,39,26);
  fill(pine,45,26,48,28,50,32,50,35,47,34,47,31);
  fill(pine,51,31,54,35,55,38,52,36);
  path(outline,2,21,2,17,4,15,7,14,10,14,12,10,14,8,18,8,21,7,27,10,31,14,35,20,38,22,43,24,
    50,29,55,35,59,39,62,38,61,41,59,44,56,45,52,45,47,43);

  // Long, angled lower jaw joining the cream belly.
  fill(sand,2,21,4,23,10,24,17,23,26,20,28,23,27,30,30,34,34,35,40,39,35,42,
    30,41,26,38,21,31,18,29,7,29,3,26);
  fill(oat,2,22,10,24,18,23,26,20,24,24,18,26,10,28,5,27);
  fill(cream,2,22,9,24,16,23,13,26,6,25);
  fill(umber,18,28,26,26,23,30);
  fill(oat,23,32,30,34,33,38,37,40,33,41,28,39);
  path(outline,2,20,1,21,1,23,3,26,6,29,10,29,18,28,21,31,26,38,30,41,35,42);
  path('#532534',2,21,6,23,10,24,17,23,22,22,26,20);
  fill(cream,7,25,9,22,11,25);
  rect(ctx,4,17,1,2,outline);
  rect(ctx,7,18,1,2,outline);

  // Bright pin of light inside a soft black oval.
  rect(ctx,18,13,6,5,ink);
  rect(ctx,19,12,4,7,ink);
  rect(ctx,19,13,2,2,'#fffcee');
  px(ctx,22,16,'#b9c2bd');

  // Forearm points down. A broad planted thigh carries the weight.
  fill(fern,27,36,29,31,31,30,34,32,30,37);
  fill(green,27,36,30,31,33,31,29,36);
  path(pine,34,32,30,37,28,37);
  path(cream,27,36,28,37);
  fill(jade,40,35,45,33,49,37,49,46,42,51,45,56,41,58,33,58,37,53,34,49,35,44);
  fill(green,40,35,44,34,44,41,40,48,35,48,36,42);
  fill(fern,47,37,49,39,49,45,42,50,45,55,40,53,36,50,41,48,46,43);
  fill(green,34,58,37,53,41,53,43,56,39,58);
  path(outline,35,42,34,47,35,50,37,53,34,55,33,58,39,58,44,57,45,55,42,50,48,46,49,43);
  fill(cream,33,58,35,55,37,58);
  fill(oat,37,58,39,56,41,58);
}

function drawPenguin(ctx) {
  const ink='#1c1b31', midnight='#30324e', dusk='#414766', back='#536182', blue='#697da4';
  const sky='#879ec4', rim='#afc5df', snow='#fffbee', ivory='#fff3d2', cream='#f5e5c5';
  const oat='#e8d3b2', bisque='#c8ae93', beakShade='#ac4c22', caramel='#d67620';
  const orange='#ed9126', yolk='#ffb42e', sun='#ffcf52', glint='#fff19d';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,26,57,22,3,'rgba(9,7,25,0.37)');
  ellipse(ctx,35,60,9,2,'rgba(9,7,25,0.28)');

  // Both heels carry weight. The far foot points left, its toes a little
  // higher in the frame than the nearer, more foreshortened foot.
  edge(beakShade,14,46,26,48,27,52,23,55,16,58,14,57,
    10,57,9,55,6,55,6,53,10,50);
  fill(caramel,7,53,13,48,24,48,26,52,22,55,16,58,14,56,11,57,10,54,7,55);
  fill(orange,7,54,14,48,22,49,25,52,21,54,16,56,14,55,10,56,10,53);
  fill(yolk,7,54,14,48,19,50,21,52,16,55,14,54,11,56,11,53);
  path(sun,7,53,11,51,14,50);
  path(caramel,10,55,12,53);
  path(caramel,15,56,17,55);
  edge(beakShade,32,51,42,49,44,52,44,56,42,59,39,61,37,61,
    35,60,32,62,30,61,29,60,26,60,26,57);
  fill(caramel,27,57,33,51,42,51,44,54,43,57,39,60,36,59,32,61,30,59,27,60);
  fill(orange,27,57,32,52,42,51,43,55,40,58,36,59,32,60,30,58,27,59);
  fill(yolk,27,58,31,53,37,54,41,53,40,56,37,58,34,57,31,59,30,57);
  path(sun,27,58,29,56,32,55);
  path(caramel,30,59,32,58);
  path(caramel,36,59,37,58);

  // The short far flipper sits behind the cheek and the curve of the chest.
  edge(midnight,12,18,16,22,12,28,7,32,3,33,1,31,2,27,5,22,8,20);
  fill(back,2,30,3,26,7,21,12,19,13,23,10,28,6,31,3,32);
  fill(blue,3,28,5,23,10,20,12,20,9,23,5,29,3,30);
  path(sky,3,26,6,22,9,20);

  // A continuous dome, nape and near shoulder. The flipper tapers into a
  // round tip below the waist, leaving the two leg joints under the body.
  edge(midnight,10,20,11,14,13,9,17,5,22,2,28,1,34,2,39,5,43,10,
    45,15,45,20,52,24,57,29,61,36,61,39,59,40,55,39,49,34,
    49,40,47,45,44,49,43,52,39,54,32,54,29,52,23,52,18,51,
    14,51,12,50,13,45,10,40,9,35,10,29,11,25);
  fill(dusk,11,24,11,15,14,9,18,5,23,2,32,2,38,5,42,10,44,16,44,21,
    49,24,54,29,60,36,60,39,56,38,50,33,47,31,48,38,46,44,43,48,
    42,51,38,53,33,53,30,50,22,51,15,51,13,50,13,44,10,34);
  fill(back,11,18,13,11,18,6,24,3,31,2,37,5,42,10,44,15,43,21,
    39,24,41,31,46,34,46,39,44,44,39,49,35,51,33,51,35,45,12,27);
  fill(blue,12,15,14,10,20,5,25,3,32,3,37,6,41,11,42,17,40,20,
    37,19,33,12,19,13);
  fill(sky,14,10,18,6,23,3,30,2,35,4,26,5,20,8);
  path(rim,17,7,21,4,25,3,29,3);
  fill(midnight,36,26,44,26,48,30,49,35,46,33,40,32);
  fill(back,37,23,43,20,50,23,56,28,60,35,60,39,56,37,49,32,45,29,39,27);
  fill(blue,40,22,45,21,51,25,56,29,59,35,54,31,49,27,45,25,40,25);
  path(sky,44,21,48,23,52,26,55,29);
  fill(back,13,46,15,48,20,49,18,51,13,50);
  fill(back,33,50,39,47,45,43,42,49,39,51,35,52);

  // Twin soft brows continue into an uninterrupted warm white bib.
  fill(bisque,10,20,11,14,14,9,17,9,21,11,25,11,30,9,34,10,37,13,
    39,18,38,25,40,33,41,39,39,46,35,49,30,51,22,51,16,49,
    12,45,10,40,10,33,12,25);
  fill(oat,11,20,12,14,14,10,17,10,21,12,28,10,34,11,37,14,38,18,
    37,25,39,33,40,39,38,45,34,48,29,50,22,50,15,47,11,42,10,35,12,26);
  fill(cream,11,19,13,13,15,10,21,12,25,12,30,10,35,12,37,16,37,20,
    34,24,27,26,19,26,13,24);
  fill(ivory,11,20,12,14,15,10,21,12,25,12,30,10,35,13,36,17,34,22,
    28,24,22,24,14,22);
  fill(snow,12,16,14,11,19,12,23,14,32,11,35,14,28,14,23,17,17,16);
  fill(cream,13,26,20,28,29,28,37,26,39,36,37,43,31,48,22,49,16,46,12,42,11,35);
  fill(ivory,13,28,22,29,31,29,36,28,37,36,34,42,28,46,20,46,15,43,12,38);
  fill(snow,14,30,23,31,31,30,34,33,33,38,27,43,19,43,15,39,13,35);
  fill(bisque,12,21,25,20,28,23,25,26,20,27,14,25);

  // The farther eye is narrow in profile. Keep the bright reflections high.
  const eye='#211928', spark='#736073';
  rect(ctx,13,13,2,6,eye);
  rect(ctx,12,14,4,4,eye);
  rect(ctx,13,14,2,1,snow);
  px(ctx,14,17,spark);
  rect(ctx,27,14,4,7,eye);
  rect(ctx,26,15,6,5,eye);
  rect(ctx,32,16,1,3,eye);
  rect(ctx,27,15,2,2,snow);
  px(ctx,30,19,spark);

  // Closed, gently smiling bill seen from the side. Its two halves meet
  // under a wide amber bridge, with a narrow highlight on the upper edge.
  fill(beakShade,11,20,15,17,21,17,24,18,25,20,24,23,22,25,16,24,12,23);
  fill(orange,12,21,18,22,24,21,23,24,18,24,14,23);
  fill(yolk,11,20,15,17,21,17,23,18,24,20,22,22,14,22);
  fill(sun,12,20,16,17,20,17,22,18,20,20,15,21);
  path(glint,14,19,16,18,19,18);
  path('#6d3824',11,21,15,22,21,22,23,21);
}

function drawPanda(ctx) {
  const ink='#211e30', shadow='#352f3c', ash='#49434d', fur='#59525c', light='#756e79', rim='#968c94';
  const umber='#a28e80', sand='#c5b4a1', tan='#deceb4', cream='#eedfc6', sun='#fff2da';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  const toe=(x,y)=>{
    rect(ctx,x-1,y,3,2,umber);
    line(ctx,x,y-1,x-1,y+1,tan);
    px(ctx,x,y,cream);
  };
  ellipse(ctx,32,53,27,4,'rgba(0,0,0,.25)');
  ellipse(ctx,39,59,13,2,'rgba(0,0,0,.36)');
  ellipse(ctx,17,55,12,2,'rgba(0,0,0,.36)');

  // Arched back and the short hind paw peeking out behind the shoulder.
  edge(umber,25,12,36,6,45,6,52,9,58,14,61,21,62,28,61,37,53,42,43,43,30,39);
  fill(tan,32,11,38,7,46,7,52,10,57,14,61,21,62,27,58,33,50,37);
  fill(cream,34,10,38,7,45,7,52,10,57,15,59,19,58,24,55,28,48,29);
  fill(sun,36,8,43,7,50,9,55,13,49,11,44,11);
  edge(shadow,51,37,57,31,61,24,62,28,62,39,61,43,58,48,54,50,47,49);
  fill(ash,52,37,58,31,62,26,61,40,57,46,53,48,50,48);
  fill(fur,57,33,61,28,60,38,58,43,54,46);
  toe(53,48);toe(57,47);

  // Both front legs land straight down, with daylight between the feet.
  edge(shadow,11,35,27,39,27,50,23,54,17,56,11,55,9,52,11,48);
  fill(ash,12,38,24,41,24,50,21,53,15,55,10,53,12,49);
  fill(fur,12,42,17,44,17,49,14,53,10,53,12,49);
  path(light,11,50,12,46,12,43);
  toe(11,52);toe(14,53);toe(18,54);
  px(ctx,14,52,sun);
  edge(shadow,24,11,33,7,40,8,47,14,53,24,56,32,54,40,51,45,51,54,47,58,41,60,34,59,33,56,34,52,34,44,25,40);
  fill(ash,32,9,40,9,46,14,52,24,55,32,53,39,49,45,49,53,44,58,35,58,34,55,35,51,35,43,41,32);
  fill(fur,36,9,41,11,46,16,51,25,52,32,49,38,46,43,45,54,40,58,35,57,36,46,43,39,46,32,44,19);
  fill(light,45,41,48,37,50,33,47,44,47,51,44,55);
  path(ash,34,46,41,43,46,38);
  fill(ash,35,45,44,41,41,44,36,47);
  path(ash,35,55,39,54,44,55);
  toe(36,56);toe(40,57);toe(44,57);
  path(tan,35,57,36,55);
  line(ctx,39,58,39,59,tan);
  line(ctx,43,58,43,59,tan);

  // Folded ears. The near one sits a little lower than the far one.
  for(const [x,y,r] of [[13,9,6],[38,11,7]]){
    disc(ctx,x,y,r+1,ink);disc(ctx,x,y,r,fur);
    disc(ctx,x,y-1,r-1,light);
    disc(ctx,x+1,y,r-1,fur);
    disc(ctx,x,y+1,r-2,shadow);
    disc(ctx,x,y+1,r-3,ash);
    path(rim,x-4,y-r+3,x-1,y-r+1,x+2,y-r+1);
  }

  // Round cheeks and a wide, low chin.
  edge(umber,1,26,3,21,7,16,14,11,21,9,28,9,36,12,42,17,46,24,47,30,46,36,42,40,36,43,28,44,18,43,10,40,5,36,2,32);
  fill(sand,2,26,4,21,8,16,15,11,23,10,28,10,36,13,42,19,46,26,46,32,44,37,39,40,31,42,22,42,12,40,5,35,2,31);
  fill(tan,2,25,5,20,11,14,19,10,27,10,35,13,40,17,43,23,44,30,41,36,35,39,25,41,14,40,6,35,2,31);
  fill(cream,3,24,7,18,13,13,20,10,28,10,35,14,39,19,40,25,38,31,33,35,23,37,13,37,5,33,3,30);
  fill(sun,7,20,11,15,18,12,23,11,29,12,33,15,26,14,21,16,15,22,11,24);
  fill(sand,6,32,10,26,18,26,23,30,24,34,20,37,12,38,7,36);

  // The markings slope away from the bridge of the nose.
  fill(ash,2,25,5,19,9,15,12,15,13,17,12,23,10,27,7,30,4,30,2,28);
  fill(fur,3,24,6,18,10,15,12,16,12,19,8,22,5,27);
  fill(ash,17,22,19,18,22,16,27,16,31,18,34,23,34,29,31,32,27,32,21,29,18,26);
  fill(fur,18,21,20,18,23,16,27,16,32,20,33,24,29,21,24,20,20,23);
  fill(shadow,20,25,26,27,31,24,33,25,31,29,28,30,23,29);
  for(const [x,y,w] of [[8,21,3],[24,23,4]]){
    const eye='#151321';
    rect(ctx,x-w,y-2,2*w+1,5,eye);
    rect(ctx,x-w+1,y-3,2*w-1,7,eye);
    rect(ctx,x-w+2,y-4,2*w-3,9,eye);
    rect(ctx,x-2,y-w+1,2,2,'#fffdf4');
    px(ctx,x+1,y+1,'#ada1a0');
  }

  // Soft cream muzzle, triangular button nose and two little smile curves.
  fill(tan,5,31,8,27,13,25,17,26,21,30,22,34,19,37,13,38,8,36);
  fill(tan,19,28,24,32,23,35,19,38,16,36);
  fill(cream,5,31,8,27,14,25,18,27,21,31,19,35,14,37,8,35);
  fill(sun,6,31,8,27,13,26,17,27,19,30,15,33,10,33);
  fill(ink,8,28,10,27,14,27,16,28,15,30,13,31,11,31,8,29);
  line(ctx,10,28,13,28,ash);
  path(ink,12,30,12,32,10,34,8,34,6,32);
  path(ink,12,32,14,34,16,34,18,32);
  line(ctx,11,33,13,33,ink);
  line(ctx,8,35,10,35,shadow);
  line(ctx,14,35,16,35,shadow);
}

function drawSlimeFoot(ctx) {
  const ink='#391e29', umber='#69302a', russet='#90402c', chestnut='#ab512f', copper='#c46539';
  const ginger='#df7942', toast='#ed9753', peach='#ffb96c', sand='#ffd086', butter='#ffe2a0';
  const shade='#c97b45', cheek='#ef914e', snout='#82402e', ivory='#fff6d8', dark='#251721';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,33,60,28,2,'rgba(36,13,26,.40)');

  // Far arm swings forward. The shaggy elbow overhangs a blunt fist.
  edge(umber,22,23,13,23,8,26,4,33,6,32,2,40,4,39,2,44,4,47,9,48,14,46,19,40);
  fill(chestnut,16,24,11,25,5,32,8,31,4,38,6,36,4,42,7,45,12,45,17,39,18,28);
  fill(copper,17,24,10,26,6,31,10,29,6,36,11,32,11,35,16,30);
  fill(ginger,14,25,11,26,7,30,12,28);
  path(toast,8,28,11,26,14,25);
  path(russet,5,39,10,35,10,37,13,35);
  path(umber,4,44,8,45,12,43);
  path(ginger,4,40,4,42,5,43);

  // Round weight low to the ground, one broad foot set a step ahead.
  edge(umber,17,24,43,24,50,34,54,46,52,54,48,57,41,60,33,61,24,61,16,59,12,56,10,52,10,41,13,32);
  fill(russet,17,25,43,26,50,34,52,46,49,52,44,56,32,59,20,58,14,55,11,50,12,37);
  fill(chestnut,18,25,41,30,45,38,45,49,42,54,32,56,20,55,14,52,11,47,13,33);
  fill(copper,18,27,36,28,39,36,37,47,33,52,22,54,15,50,12,46,14,34);
  path(russet,41,36,38,43,40,40,38,48,35,51);
  // Golden bib, cut by the points of the collar.
  fill(shade,18,24,36,26,38,36,36,43,32,46,31,50,25,54,19,53,15,50,13,44,14,34);
  fill(toast,17,28,32,28,36,35,35,42,32,44,29,49,24,52,18,51,14,47,14,38);
  fill(peach,16,30,31,28,33,34,33,40,29,45,27,48,21,50,16,47,14,41);
  fill(sand,16,31,24,30,20,38,20,44,17,43,16,40);
  path(butter,17,35,16,39,17,42);
  path(ginger,24,54,28,53,31,51);

  for(const [x,y] of [[11,53],[15,55],[19,56],[28,57],[33,58],[38,57]]){
    edge(shade,x-2,y,x,y-2,x+2,y-1,x+3,y+1,x+2,y+3,x-1,y+3,x-2,y+2);
    fill(toast,x-1,y,x+1,y-1,x+3,y+1,x+1,y+2,x-1,y+2);
    path(peach,x-1,y,x,y-1,x+1,y-1);
    px(ctx,x,y-1,butter);
  }

  // Near arm, a second layer of pointed fur across the knuckles.
  edge(umber,42,25,50,26,55,29,61,36,58,36,62,43,60,43,61,49,60,49,60,54,57,58,51,59,46,57,43,53,42,46,40,42,42,42,39,36);
  fill(russet,41,32,47,27,54,30,59,35,56,34,60,42,58,41,60,48,58,47,59,54,56,57,51,57,45,53,44,46,41,40);
  fill(chestnut,45,30,50,29,55,32,58,36,56,36,58,41,56,41,59,48,57,47,58,53,55,56,48,55,45,51,46,45,43,42);
  fill(copper,43,30,51,28,57,34,54,33,59,40,54,37,56,44,52,42,49,46,46,39,44,40);
  fill(ginger,47,29,51,29,56,33,52,32,55,37,51,34,51,40,48,36,46,37);
  path(toast,50,29,54,31,57,34);
  path(russet,46,39,49,45,52,42,56,45);
  path(umber,46,46,49,50,52,48,55,50,57,48);
  fill(copper,46,47,49,51,52,49,55,51,57,49,57,54,53,55,48,54);
  path(ginger,47,49,49,51,50,51);
  path(russet,51,53,52,55,55,55);

  // Back mane and layered jagged collar.
  edge(russet,17,12,45,11,51,17,48,17,54,24,49,23,53,29,45,26,47,32,42,30,39,37,34,32,31,36,27,31,23,34,20,30,17,34,17,28,11,29,14,24,10,24,15,18);
  fill(chestnut,17,14,43,14,47,18,45,17,52,23,46,21,50,27,44,25,45,30,40,28,39,35,34,30,31,34,27,29,23,33,20,28,18,31,18,26,13,28,16,23,14,23);
  fill(copper,16,16,42,13,46,19,43,18,47,24,42,22,42,28,39,26,38,31,34,27,31,31,28,27,24,30,20,27,17,28,17,23,14,24);
  path(ginger,45,20,49,22,51,23);
  path(copper,44,27,47,28,48,29);
  path(toast,19,26,21,27,23,29);

  // Close-set glass eyes, broad muzzle, two small ivory tusks.
  edge(shade,14,14,18,9,28,8,37,11,39,17,41,22,37,26,31,28,22,28,16,26,13,23,12,20);
  fill(toast,15,14,21,10,31,10,36,14,38,19,39,22,35,25,28,26,19,25,14,23,13,19);
  fill(peach,15,14,20,10,30,11,35,16,33,21,29,24,20,24,15,22,13,19);
  fill(sand,15,18,21,16,27,17,31,20,26,21,18,21,14,20);
  path(butter,15,19,17,18,20,18);
  rect(ctx,14,18,3,2,cheek); rect(ctx,31,19,4,2,cheek);
  for(const x of [18,28]){
    rect(ctx,x-1,13,3,5,dark);
    rect(ctx,x-2,14,5,3,dark);
    rect(ctx,x-1,14,1,1,ivory);
    px(ctx,x+1,16,snout);
  }
  fill(snout,19,18,21,17,24,18,23,20,21,20);
  path(umber,20,19,21,20,23,19);
  path(ink,15,21,18,22,26,22,31,21,33,20);
  path(peach,19,23,25,23,30,22);
  fill(ivory,15,22,16,18,17,19,18,22);
  path(butter,16,19,16,21,17,22);
  fill(ivory,26,22,28,18,29,19,30,22);
  path(butter,29,21,30,22);

  // Windswept fringe sits above both eyes.
  edge(chestnut,11,15,15,10,14,10,19,5,25,2,33,1,41,3,47,7,52,13,48,12,51,17,44,14,45,18,37,13,35,16,31,11,28,12,25,10,22,12,20,10,17,12,17,10);
  fill(copper,13,14,19,8,17,9,21,5,29,2,36,2,43,5,50,12,45,10,49,15,42,12,43,16,36,11,35,14,31,10,27,11,25,9,22,11,20,9,18,11,18,9);
  fill(ginger,17,10,21,5,26,3,34,2,41,4,45,8,39,6,41,10,36,8,36,13,31,9,28,10,25,8,21,10,22,7);
  fill(toast,19,8,24,4,31,2,37,3,29,4,25,7,25,5);
  path(peach,23,4,28,3,33,2);
  path(ginger,40,10,43,12,45,12);
}

function drawCaveSlime(ctx) {
  const ink='#221932', dusk='#413555', rock='#625674', stone='#90849a', ash='#b2aab2', pearl='#d8d7cf';
  const ocean='#204c82', lake='#2689ba', cyan='#37d5e2', mint='#85f7d0', snow='#f1fff4';
  const purple='#66338a', orchid='#9946b5', pink='#da55ae', rose='#ff84ad', apricot='#ffb580';
  const lemon='#ffeb74', lime='#c9ec71', jade='#54ce91', iris='#7166e5', lilac='#bba1ff';
  const { fill, path, edge } = pixelBrush(ctx, ink);
  ellipse(ctx,33,59,27,2,'rgba(22,12,43,.44)');

  // The high stone facets rise through the back of the mantle.
  edge(dusk,9,29,11,19,16,13,22,10,28,11,31,14,36,9,42,8,48,10,53,16,54,22,58,27,57,37,49,41);
  fill(rock,10,26,13,18,17,13,23,11,28,13,31,18,35,13,40,9,47,11,52,16,53,23,57,28,56,33,47,34);
  fill(stone,11,25,14,18,19,13,24,12,28,14,31,21,22,26);
  fill(ash,14,22,18,14,25,13,28,20,22,24);
  fill(pearl,17,20,20,15,25,15,27,19);
  path(pearl,13,19,17,14,20,13);
  fill(stone,31,20,36,12,41,9,48,11,52,18,49,24);
  fill(ash,34,17,38,12,43,10,47,12,49,19,40,21);
  fill(pearl,35,17,40,12,45,12,47,17);
  path(rock,46,13,48,19,53,20);
  path(lilac,50,15,52,18,53,22);
  edge(rock,2,35,4,29,9,24,14,23,19,26,17,37,10,44,5,43);
  fill(stone,3,35,6,29,11,24,17,25,11,37,5,42);
  fill(ash,4,35,7,29,12,26,15,27,11,34,5,39);
  fill(pearl,7,30,10,26,13,26,12,29);
  path(lilac,4,34,6,30,8,28);

  // A single warm-grey stone sits under the rim. The body overlaps its upper left.
  const basalt='#574e4c', shale='#756a65', taupe='#938983', chalk='#b1aaa0';
  edge(basalt,37,51,46,46,54,44,59,47,62,51,62,56,57,60,49,60,42,58,38,56);
  fill(shale,39,53,45,48,54,45,59,48,61,51,61,56,56,59,49,59,42,57);
  fill(taupe,43,53,54,46,58,48,61,52,57,56,50,57);
  fill('#817670',54,46,59,48,61,52,57,53,51,51);
  fill(chalk,50,52,57,52,59,55,51,55);
  fill('#e0dfce',49,52,56,52,58,56);
  fill('#a39a91',44,54,50,56,50,59,44,57);
  fill('#968c83',50,56,57,57,55,59,50,59);
  path(shale,40,55,46,53,53,49,56,47);
  path(basalt,59,58,61,56,61,55);
  path(ink,62,56,61,57,59,58,57,60);

  // The translucent body crosses from lemon and rose to a clear blue rim.
  fill(ocean,5,41,8,34,11,30,16,24,23,19,29,17,36,17,42,19,48,22,54,25,58,30,60,36,59,41,60,45,57,49,50,52,41,55,33,57,23,58,14,55,9,51);
  path(ink,5,41,9,51,14,55,23,58,33,57,41,55,50,52,57,49,60,45,59,41,60,36,58,30,57,28);
  fill(lake,6,41,13,29,27,19,40,19,52,24,59,33,58,41,59,45,56,48,47,52,34,56,23,57,14,54,10,50);
  fill(cyan,8,41,17,38,53,32,58,35,56,40,59,45,53,49,39,54,26,56,16,53,12,50);
  fill(mint,36,52,47,48,56,45,55,48,46,51,39,53);
  path(mint,23,55,29,55,36,54);
  fill(iris,7,41,13,32,26,23,44,23,54,27,59,34,56,41,46,47,35,51,21,53,13,51);
  fill(lilac,10,44,19,39,47,34,56,32,53,40,44,46,34,49,22,51,15,49);
  fill(orchid,7,39,12,30,24,21,39,19,54,26,58,33,54,39,47,43,31,46,21,47,12,46);
  fill(pink,6,41,10,33,20,23,32,18,43,21,53,26,56,32,52,38,40,42,30,44,21,46,10,45);
  fill(rose,7,40,12,29,22,21,35,18,43,21,53,26,47,34,34,36,20,39,13,37);
  fill(apricot,10,34,15,26,24,20,35,18,43,21,48,25,39,30,25,34,17,36);
  fill(lemon,11,31,17,24,25,19,34,18,41,20,45,23,35,26,25,31,16,34);
  fill(lime,12,29,18,23,26,18,32,18,32,22,24,26,17,31);
  fill(jade,15,27,20,22,27,18,31,18,25,22);
  fill(mint,19,23,24,19,29,18,24,21);
  path(mint,12,29,16,25,20,22);
  path(mint,15,28,23,23,29,20);
  path(snow,18,24,21,22,24,21);
  path(snow,33,18,37,19,40,20);
  path(lemon,42,20,47,23);
  path(rose,48,23,53,26,56,30);
  path(lilac,56,32,57,35,55,39);

  // The body washes over the bases of the two stones. Leave a few planes exposed.
  fill('#609f99',11,24,14,20,21,18,19,23,15,27);
  fill('#94dac0',14,22,18,18,23,18,19,22);
  fill(mint,14,24,19,21,23,20,16,25);
  path(jade,11,24,15,24,20,21);
  path(snow,15,24,17,23);
  fill('#e2bdad',33,18,38,16,45,17,49,22,42,23,39,20);
  fill(pearl,35,17,41,15,45,16,45,19,40,19);
  fill('#be8598',49,17,53,20,56,27,50,25,46,23);
  fill('#ea98ac',46,21,50,20,54,26,48,24);
  fill(apricot,39,19,44,19,49,24,45,23);
  path(lemon,34,18,38,18,44,21);
  path(rose,46,23,51,25,54,28);
  path(orchid,54,22,57,26,58,30);
  // The left facet disappears into the pink cheek.
  fill('#da91ac',4,36,7,32,12,28,10,35,8,39,6,42);
  fill(apricot,7,31,11,27,15,27,10,33);
  fill(lime,9,29,12,26,16,25,12,28);
  fill(rose,4,37,9,35,8,40,5,41);
  fill(pink,4,39,7,41,11,43,9,45,5,43);
  path(orchid,5,42,9,44,12,44);
  path(lilac,5,39,7,40);
  path(snow,9,30,10,29);

  // Bright facets show through the cheek. Offset the planes from the eyes.
  fill(rose,29,29,38,28,45,34,39,36,31,34);
  fill(lemon,29,28,38,31,32,32);
  fill(apricot,30,26,37,25,42,28,38,30);
  fill(pink,44,28,50,26,53,34,48,35);
  fill(rose,44,28,50,27,49,32,43,33);
  fill(apricot,44,25,48,24,51,27);
  path(lemon,43,25,47,25);
  fill(pink,31,35,41,34,46,39,40,42,31,40);
  fill(lilac,25,42,40,42,43,47,33,49);
  fill(pearl,31,41,41,39,43,46);
  fill(snow,34,44,41,44,43,47,39,47);
  fill(lilac,14,47,17,41,23,45,33,49,22,49);
  fill(pearl,15,47,17,41,24,47);
  fill(snow,16,46,17,43,22,47,16,47);
  path(mint,44,48,50,46,53,43);
  path(cyan,12,50,17,52,21,52);
  // The rim cuts cleanly across the top-left face of the stone.
  path(ocean,49,51,53,50,56,48);
  path(ink,40,55,49,52,53,51,57,49,58,47);
  rect(ctx,12,40,3,1,rose);
  rect(ctx,31,39,3,1,rose);

  // Three pearl-tipped feelers grow from the same prismatic cave seed.
  for(const [x,y,bx,by] of [[16,5,24,20],[23,4,28,20],[43,5,36,19]]){
    path(ink,x-1,y,bx-1,by);
    path(ink,x+1,y,bx+1,by);
    path(rock,x,y,bx,by);
    disc(ctx,x,y,3,ink);
    rect(ctx,x-1,y-2,3,5,cyan);
    rect(ctx,x-2,y-1,5,3,cyan);
    rect(ctx,x-1,y-2,3,3,mint);
    rect(ctx,x-2,y-1,4,2,mint);
    rect(ctx,x-1,y-2,2,2,snow);
    px(ctx,x-2,y,snow);
    px(ctx,x+1,y+1,mint);
  }

  path(jade,22,20,24,21,28,20);
  path(lemon,35,19,38,19);

  for(const [x,y] of [[13,34],[26,35]]){
    rect(ctx,x-2,y-3,5,7,ink);
    rect(ctx,x-3,y-2,7,5,ink);
    rect(ctx,x-2,y-2,2,2,snow);
    px(ctx,x-2,y,mint);
    rect(ctx,x+1,y+1,2,1,purple);
    px(ctx,x+1,y+2,lilac);
  }
  rect(ctx,18,38,3,4,purple);
  rect(ctx,17,39,5,2,purple);
  rect(ctx,19,39,1,2,ink);
  rect(ctx,19,41,1,1,rose);
  rect(ctx,18,42,3,1,rose);
}

export const BOSS_SPRITES = {
  crocodile: { label: 'Crocodile', draw: drawCrocodile },
  crocodile_hard: { label: 'Crocodile Hard', draw: drawCrocodile },
  dino_boss: { label: 'Dino', draw: drawDino },
  penguin_boss: { label: 'Penguin', draw: drawPenguin },
  panda_boss: { label: 'Panda', draw: drawPanda },
  lion_boss: { label: 'Lion', draw: drawLion },
  slimefoot: { label: 'SlimeFoot', draw: drawSlimeFoot },
  hippo_boss: { label: 'Hippy', draw: drawHippo },
  snail_boss: { label: 'Snail Boss', draw: drawSnail },
  snake_boss: { label: 'Snake Boss', draw: drawCobra },
  cobra: { label: 'Snake Boss', draw: drawCobra },
  rock_golem: { label: 'Rock Golem', draw: drawGolem },
  golem: { label: 'Rock Golem', draw: drawGolem },
  slime_daddy: { label: 'Slime Daddy', draw: drawSlimeKing },
  slime_king: { label: 'Slime Daddy', draw: drawSlimeKing },
  frost_yeti: { label: 'Frost Yeti', draw: drawIceGolem },
  yeti: { label: 'Frost Yeti', draw: drawIceGolem },
  ice_golem: { label: 'Frost Yeti', draw: drawIceGolem },
  dragon: { label: 'Dragon', draw: drawDragon },
  dragon_boss: { label: 'Dragon', draw: drawDragon },
  skele: { label: 'Skele', draw: drawSkeleton },
  skeleton: { label: 'Skele', draw: drawSkeleton },
  spider: { label: 'Spider', draw: drawSpider },
  spider_boss: { label: 'Spider', draw: drawSpider },
  wizard: { label: 'Wizard', draw: drawWizard },
  wizard_boss: { label: 'Wizard', draw: drawWizard },
  alien: { label: 'Alien', draw: drawAlien },
  alien_boss: { label: 'Alien', draw: drawAlien },
  giant_cave_slime: { label: 'Giant Cave Slime', draw: drawCaveSlime },
  cave_slime: { label: 'Giant Cave Slime', draw: drawCaveSlime },
  rat: { label: 'Rat', draw: drawRat },
  rat_boss: { label: 'Rat', draw: drawRat },
  bee: { label: 'Bee', draw: drawBee },
  bee_boss: { label: 'Bee', draw: drawBee },
  frog: { label: 'Frog', draw: drawFrog },
  frog_boss: { label: 'Frog', draw: drawFrog },
};

const KC_TO_BOSS_KEY = {
  croc_kc: 'crocodile',
  penguin_kc:'penguin_boss',panda_kc:'panda_boss',
  dino_kc:'dino_boss',lion_kc:'lion_boss',slimefoot_kc:'slimefoot',
  snail_kc: 'snail_boss',
  hippo_kc: 'hippo_boss',
  snake_kc: 'snake_boss',
  golem_kc: 'rock_golem',
  slime_daddy_kc: 'slime_daddy',
  cave_slime_kc: 'giant_cave_slime',
  yeti_kc: 'frost_yeti',
  dragon_kc: 'dragon',
  skele_kc: 'skele',
  spider_kc: 'spider',
  wizard_kc: 'wizard',
  alien_kc: 'alien',
  rat_kc: 'rat',
  bee_kc: 'bee',
  frog_kc: 'frog',
};

export function bossKeyForKc(id) {
  return Object.hasOwn(KC_TO_BOSS_KEY, id) ? KC_TO_BOSS_KEY[id] : null;
}

export function kcForBossKey(key) {
  return Object.keys(KC_TO_BOSS_KEY).find(column => KC_TO_BOSS_KEY[column] === key);
}

// The activity feed, encounter names and leaderboard columns use different
// spellings. Keep the aliases here so other canvas users see the same art.
const BOSS_ALIASES = {
  croc: 'crocodile', croc_boss: 'crocodile', crocodile_boss: 'crocodile',
  croc_boss_hard: 'crocodile_hard', hard_crocodile: 'crocodile_hard',
  croc_hard: 'crocodile_hard', ice_demon: 'frost_yeti', skele_boss: 'skele',
  trex_boss: 'dino_boss', giant_rat: 'rat', hippy: 'hippo_boss',
  lion: 'lion_boss', penguin: 'penguin_boss', panda: 'panda_boss',
  dino: 'dino_boss', snail: 'snail_boss', hippo: 'hippo_boss', snake: 'snake_boss',
};

export function normalizeBossKey(key) {
  const k = String(key || '').trim();
  if (Object.hasOwn(BOSS_SPRITES, k)) return k;
  const id = k
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return Object.hasOwn(BOSS_ALIASES, id) ? BOSS_ALIASES[id] : bossKeyForKc(id) || id;
}

export function bossLabel(key) {
  const k = normalizeBossKey(key);
  return BOSS_SPRITES[k]?.label || k.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function escAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function bossSpriteHtml(key, className = '') {
  const k = normalizeBossKey(key);
  const meta = BOSS_SPRITES[k];
  if (!meta?.draw) return '<span class="boss-sprite-fallback" aria-hidden="true">👹</span>';
  const cls = className ? ` ${escAttr(className)}` : '';
  const label = escAttr(meta.label);
  return `<span class="boss-sprite-frame${cls}" title="${label}">
    <canvas class="boss-sprite" width="${W}" height="${H}" data-boss-sprite="${escAttr(k)}" aria-label="${label}"></canvas>
  </span>`;
}

export function drawBossSprite(canvas, key) {
  const k = normalizeBossKey(key);
  const meta = BOSS_SPRITES[k];
  if (!meta?.draw || !canvas) return false;

  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext?.('2d');
  if (!ctx) return false;

  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, W, H);
  meta.draw(ctx);
  return true;
}

export function renderBossSprites(root = document) {
  root.querySelectorAll?.('canvas[data-boss-sprite]').forEach(canvas => {
    const key = canvas.dataset.bossSprite;
    if (canvas.dataset.bossSpriteRendered === key) return;
    if (drawBossSprite(canvas, key)) canvas.dataset.bossSpriteRendered = key;
  });
}
