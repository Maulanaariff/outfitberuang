
// character
const CHARACTER_IMAGE = "";

//  backgrounds 
const BACKGROUNDS = [
  { image: "", sky: "#ead595", flower: "#e8dc6a" },
  { image: "", sky: "#989bd8", flower: "#7f8fe0" },
  { image: "", sky: "#d3d6cd", flower: "#d9df8a" },
];

// clothes
const ITEMS = {
  top: [
    { id: "vest",    image: "", icon: "" },
    { id: "shirt",   image: "", icon: "" },
    { id: "sweater", image: "", icon: "" },
  ],
  bottom: [
    { id: "shorts",  image: "", icon: "" },
    { id: "skirt",   image: "", icon: "" },
    { id: "jeans",   image: "", icon: "" },
  ],
  hat: [
    { id: "straw",   image: "", icon: "" },
    { id: "frog",    image: "", icon: "" },
    { id: "bow",     image: "", icon: "" },
  ],
};

//colors
const FUR = "#f0f2f8", INK = "#141414";

const ART = {
  base: [
    [7,5,5,5,FUR], [20,5,5,5,FUR],       // ears
    [8,8,16,13,FUR], [7,10,18,9,FUR],       // head
    [11,21,10,11,FUR], [7,22,4,3,FUR], [21,22,4,3,FUR], // body, arms
    [11,32,4,5,FUR], [17,32,4,5,FUR],       // legs
  ],
  face: [
    [13,16,6,4,"#eec9b1"], [11,13,2,2,INK], [19,13,2,2,INK], [15,16,2,1,INK],
    [9,16,2,1,"#eb9a94"], [21,16,2,1,"#eb9a94"],
  ],
  vest:    [[11,24,10,7,"#5a78c8"], [11,22,3,2,"#5a78c8"], [18,22,3,2,"#5a78c8"], [15,25,2,4,"#fff"], [14,26,4,2,"#fff"]],
  shirt:   [[11,22,10,9,"#e0684a"], [8,22,3,3,"#e0684a"], [21,22,3,3,"#e0684a"],
            [13,23,1,7,"#f6e3c5"], [16,23,1,7,"#f6e3c5"], [19,23,1,7,"#f6e3c5"]],
  sweater: [[11,22,10,9,"#bcd0e6"], [8,22,3,3,"#bcd0e6"], [21,22,3,3,"#bcd0e6"],
            [14,25,4,3,"#e0684a"], [15,24,2,1,"#e0684a"]],
  shorts:  [[11,30,10,2,"#c9b48a"], [11,32,4,2,"#c9b48a"], [17,32,4,2,"#c9b48a"]],
  skirt:   [[11,30,10,2,"#7fa3dc"], [10,32,12,2,"#7fa3dc"], [13,31,1,3,"#5a78c8"], [18,31,1,3,"#5a78c8"]],
  jeans:   [[11,30,10,2,"#48689a"], [11,32,4,4,"#48689a"], [17,32,4,4,"#48689a"]],
  straw:   [[11,3,10,3,"#c98a55"], [9,6,14,3,"#c98a55"], [7,9,18,2,"#dca66c"], [11,7,2,2,"#e0684a"]],
  frog:    [[9,3,4,4,"#9dbb63"], [19,3,4,4,"#9dbb63"], [9,6,14,5,"#9dbb63"],
            [10,4,2,2,INK], [20,4,2,2,INK], [13,8,6,1,INK]],
  bow:     [[7,4,4,6,"#6f94dc"], [13,4,4,6,"#6f94dc"], [11,6,2,2,"#a9c0ee"]],
};

const svgURL = (body, box, extra = "") =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" shape-rendering="crispEdges" ${extra}>${body}</svg>`
  );

const rect = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;

// draw blocks with a pixel outline around them
const pixels = (blocks) =>
  blocks.map(([x,y,w,h]) => rect(x-.7, y-.7, w+1.4, h+1.4, INK)).join("") +
  blocks.map(b => rect(...b)).join("");

const wearArt = (id) => svgURL(pixels(ART[id]), "0 0 32 40");

function iconArt(id) {
  const b = ART[id];
  const x = Math.min(...b.map(r => r[0])) - 1;
  const y = Math.min(...b.map(r => r[1])) - 1;
  const w = Math.max(...b.map(r => r[0] + r[2])) + 1 - x;
  const h = Math.max(...b.map(r => r[1] + r[3])) + 1 - y;
  return svgURL(pixels(b), `${x} ${y} ${w} ${h}`);
}

// pixel meadow with clouds
function meadow({ sky, flower }) {
  const P = 4; // size of one "pixel"
  let s = rect(0, 0, 640, 400, sky);

  const cloud = (cx, cy, r, color) => {
    for (let dy = -r; dy <= 0; dy += P) {
      const half = Math.round(Math.sqrt(r*r - dy*dy) / P) * P;
      s += rect(cx - half, cy + dy, half * 2, P, color);
    }
  };
  [[60,40],[250,28],[470,52],[600,24]].forEach(([x,y]) => {
    cloud(x, y, 16, "#eee8e4"); cloud(x+18, y, 24, "#eee8e4"); cloud(x+40, y, 12, "#eee8e4");
  });
  [[20,230,60],[90,230,44],[150,230,30],[470,230,40],[540,230,72],[620,230,50],[320,230,28]]
    .forEach(([x,y,r]) => { cloud(x, y, r, "#e3d6da"); cloud(x+6, y+4, r-10, "#efe4df"); });

  // hills
  for (let x = 0; x < 640; x += P) {
    const far  = 215 + Math.round((Math.sin(x/60) * 10) / P) * P;
    const near = 240 + Math.round((Math.sin(x/95 + 2) * 8) / P) * P;
    s += rect(x, far, P, 400 - far, "#9fbd6c") + rect(x, near, P, 400 - near, "#aecb68");
  }

  // grass and flowers (same position every time)
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const snap = (n) => Math.floor(n / P) * P;
  for (let i = 0; i < 700; i++) {
    s += rect(snap(rnd()*640), snap(250 + rnd()*150), P*2, P, rnd() > .5 ? "#92b355" : "#c2d97e");
  }
  for (let i = 0; i < 120; i++) {
    const x = snap(rnd()*640), y = snap(258 + rnd()*140);
    s += rect(x, y, P*2, P, flower) + rect(x+P/2, y-P/2, P, P*2, flower);
  }
  return svgURL(s, "0 0 640 400", 'preserveAspectRatio="xMidYMid slice"');
}

//logic
const $ = (id) => document.getElementById(id);
const outfit = { top: "shirt", bottom: "shorts", hat: "straw" };
let category = "top";
let bgIndex = 0;

function showBackground() {
  const bg = BACKGROUNDS[bgIndex];
  const src = bg.image || meadow(bg);
  for (const el of [$("pageBg"), $("sceneBg")]) {
    el.style.background = `url("${src}") center bottom / cover no-repeat`;
    el.style.imageRendering = "pixelated";
  }
}

function showCharacter() {
  $("layer-base").src = CHARACTER_IMAGE ||
    svgURL(pixels(ART.base) + ART.face.map(b => rect(...b)).join(""), "0 0 32 40");

  for (const cat in ITEMS) {
    const layer = $("layer-" + cat);
    const item = ITEMS[cat].find(i => i.id === outfit[cat]);
    if (item) layer.src = item.image || wearArt(item.id);
    else layer.removeAttribute("src");
  }
}

function showTray() {
  $("tray").innerHTML = "";
  ITEMS[category].forEach(item => {
    const btn = document.createElement("button");
    btn.className = "item" + (outfit[category] === item.id ? " selected" : "");
    btn.setAttribute("aria-label", item.id);

    const img = document.createElement("img");
    img.src = item.icon || item.image || iconArt(item.id);
    img.alt = "";
    btn.appendChild(img);

    btn.onclick = () => {
      // click again to take it off
      outfit[category] = outfit[category] === item.id ? null : item.id;
      showCharacter();
      showTray();
    };
    $("tray").appendChild(btn);
  });
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.onclick = () => {
    document.querySelector(".tab.active").classList.remove("active");
    tab.classList.add("active");
    category = tab.dataset.cat;
    showTray();
  };
});

function changeBackground(step) {
  bgIndex = (bgIndex + step + BACKGROUNDS.length) % BACKGROUNDS.length;
  showBackground();
}
$("prev").onclick = () => changeBackground(-1);
$("next").onclick = () => changeBackground(1);

// check button: the character does a happy hop
$("done").onclick = () => {
  const c = $("character");
  c.classList.remove("hop");
  void c.offsetWidth; // restart the animation
  c.classList.add("hop");
};

showBackground();
showCharacter();
showTray();
