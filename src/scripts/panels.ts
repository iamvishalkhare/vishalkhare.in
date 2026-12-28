// Experience and education panels: hover or focus opens them on wide screens, tap on narrow ones.
import { still } from "./env";

const list = document.querySelector<HTMLElement>(".panels")!;
const panels = [...list.children] as HTMLElement[];
const buttons = panels.map((p) => p.querySelector("button")!);
let used = false;

const wide = () => getComputedStyle(list).display === "flex";
const indexOf = (e: Event) => panels.findIndex((p) => p.contains(e.target as Node));
const pick = (index: number, toggle = false) =>
  panels.forEach((panel, i) => {
    const on = i === index && !(toggle && panel.classList.contains("on"));
    panel.classList.toggle("on", on);
    buttons[i].setAttribute("aria-expanded", String(on));
  });
const choose = (index: number, toggle = false) => {
  if (index < 0) return;
  used = true;
  pick(index, toggle);
};

list.addEventListener("pointerover", (e) => {
  if (e.pointerType !== "touch" && wide()) choose(indexOf(e));
});
list.addEventListener("focusin", (e) => {
  if (wide() && (e.target as Element).matches(":focus-visible")) choose(indexOf(e));
});
list.addEventListener("click", (e) => {
  const target = e.target as Element;
  if (target.closest("a")) return;
  const index = indexOf(e);
  if (wide()) choose(index);
  else if (target.closest("button") || !panels[index]?.classList.contains("on"))
    choose(index, true);
});

// The first time the panels come into view, they rise one by one, then open in date order.
if (!still) {
  list.classList.add("waiting");
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      list.classList.add("go");
      setTimeout(() => list.classList.remove("waiting", "go"), 2200);
      if (!wide()) return;
      if (!used) pick(0);
      const step = (i: number) => {
        if (used || i >= panels.length) return;
        pick(i);
        setTimeout(() => step(i + 1), 330);
      };
      setTimeout(() => step(1), 1100);
    },
    { threshold: 0.15 },
  );
  observer.observe(list);
}
