// The hero drawing: tangled lines gather into one band, then fan out in order.
// They run left to right on desktop and top to bottom on small screens.
import { small, still } from "./env";

type Line = {
  from: number;
  i: number;
  f1: number;
  f2: number;
  p1: number;
  p2: number;
  amp: number;
  speed: number;
  offset: number;
  hot: boolean;
};

const canvas = document.querySelector<HTMLCanvasElement>(".hero canvas")!;
const ctx = canvas.getContext("2d")!;
const TAU = 6.283;
const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
const calm = still || Boolean(saveData);

const ease = (v: number) => {
  v = Math.max(0, Math.min(1, v));
  return v * v * v * (v * (v * 6 - 15) + 10);
};

const makeLines = (vertical: boolean): Line[] => {
  // A fixed seed draws the same picture on every visit.
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const count = vertical ? 44 : 66;
  const hot = vertical ? [6, 17, 27, 37] : [8, 23, 37, 52];
  const order = [...Array(count).keys()];
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.map((o, i) => ({
    from: (o + 0.5) / count,
    i,
    f1: vertical ? 0.8 + random() * 1.5 : 1.5 + random() * 2.6,
    f2: vertical ? 1.8 + random() * 2.4 : 3 + random() * 4,
    p1: random() * 7,
    p2: random() * 7,
    amp: (vertical ? 0.05 : 0.04) + random() * 0.09,
    speed: vertical ? 0.06 + random() * 0.06 : 0.05 + random() * 0.05,
    offset: random(),
    hot: hot.includes(i),
  }));
};

let vertical = small.matches;
let lines = makeLines(vertical);
let width = 0;
let height = 0;
let ink = "#111";
let pointerX = -1e4;
let pointerY = -1e4;
let pull = 0;
let wantedPull = 0;
let push = 0;
let time = 0;
let last = 0;
let frame = 0;
let visible = true;

/** Position across the flow for line `l` at progress `u` (0 to 1) along it. */
const across = (l: Line, u: number) => {
  const n = lines.length;
  const k = (l.i + 0.5) / n;
  const span = vertical ? width : height;
  const wave =
    Math.sin(u * l.f1 * TAU + l.p1 + time * 0.32) +
    0.45 * Math.sin(u * l.f2 * TAU + l.p2 - time * 0.24);
  const gap = vertical ? Math.min(5, (span / n) * 0.42) : Math.min(4.2, (span / n) * 0.62);
  const middle = span / 2 + (l.i - (n - 1) / 2) * gap;
  let p = span * (vertical ? 0.06 + 0.88 * l.from : 0.13 + 0.74 * l.from) + span * l.amp * wave;
  if (vertical) {
    p += (middle - p) * ease((u - 0.05) / 0.47);
    p += (width * (-0.02 + 1.04 * k) - middle) * ease((u - 0.6) / 0.42);
    const along = (u * height - pointerY) / 70;
    const off = p - pointerX;
    const g = Math.exp(-along * along) * Math.exp((-off * off) / 5000) * pull;
    return p + Math.sign(off || 1) * g * 26;
  }
  p += (middle - p) * ease((u - 0.04) / 0.42);
  p += (height * (0.03 + 0.94 * k) - middle) * ease((u - 0.56) / 0.44);
  const along = (u * width - pointerX) / (width * 0.07 + 30);
  const off = p - pointerY;
  const g = Math.exp(-along * along) * Math.exp((-off * off) / 9000) * pull;
  return p + Math.sign(off || 1) * g * 34;
};

const trace = (l: Line) => {
  const steps = vertical ? 90 : 110;
  ctx.beginPath();
  for (let s = 0; s <= steps; s++) {
    const u = s / steps;
    const p = across(l, u);
    if (vertical) ctx.lineTo(p, u * height);
    else ctx.lineTo(u * width, p);
  }
  ctx.stroke();
};

const draw = () => {
  if (!width) return;
  ctx.clearRect(0, 0, width, height);
  ctx.lineJoin = "round";
  ctx.strokeStyle = ink;
  ctx.lineWidth = vertical ? 1 : 1.15;
  for (const l of lines) if (!l.hot) trace(l);
  ctx.strokeStyle = "#ff4f00";
  ctx.lineWidth = vertical ? 2.2 : 2.6;
  for (const l of lines) if (l.hot) trace(l);
  for (const l of lines) {
    if (!l.hot && l.i % 3) continue;
    const u = (l.offset + time * l.speed) % 1;
    const p = across(l, u);
    ctx.fillStyle = l.hot ? "#ff4f00" : ink;
    ctx.beginPath();
    if (vertical) ctx.arc(p, u * height, l.hot ? 4.6 : 2.6, 0, 7);
    else ctx.arc(u * width, p, l.hot ? 5.5 : 3, 0, 7);
    ctx.fill();
  }
};

const resize = () => {
  const ratio = Math.min(2, devicePixelRatio || 1);
  if (vertical !== small.matches) {
    vertical = small.matches;
    lines = makeLines(vertical);
  }
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  if (!width) return;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  draw();
};

const tick = (now: number) => {
  frame = 0;
  const elapsed = Math.min(0.05, (now - (last || now)) / 1000);
  last = now;
  push *= 0.92;
  time += elapsed * (1 + push);
  pull += (wantedPull - pull) * 0.12;
  draw();
  start();
};
const start = () => {
  if (!frame && visible && !calm) frame = requestAnimationFrame(tick);
};

const paint = () => {
  ink = document.documentElement.dataset.theme === "dark" ? "#e9e9e7" : "#111";
  draw();
};

const touch = (e: PointerEvent) => {
  const box = canvas.getBoundingClientRect();
  pointerX = e.clientX - box.left;
  pointerY = e.clientY - box.top;
  wantedPull = 1;
  if (calm) {
    pull = 1;
    draw();
  }
};
const release = () => {
  wantedPull = 0;
  if (calm) {
    pull = 0;
    draw();
  }
};
canvas.addEventListener("pointerdown", touch);
canvas.addEventListener("pointermove", touch);
for (const type of ["pointerleave", "pointerup", "pointercancel"] as const)
  canvas.addEventListener(type, release);

// On small screens, scrolling hurries the dots along.
let lastScroll = scrollY;
addEventListener(
  "scroll",
  () => {
    if (vertical) push = Math.min(7, push + Math.abs(scrollY - lastScroll) * 0.06);
    lastScroll = scrollY;
  },
  { passive: true },
);

addEventListener("themechange", paint);
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver((entries) => {
  visible = entries[entries.length - 1].isIntersecting;
  last = 0;
  start();
}).observe(canvas);
paint();
resize();
