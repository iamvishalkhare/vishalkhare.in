export {};

// Marks the current section in the bottom bar on small screens.
const tabs = [...document.querySelectorAll<HTMLAnchorElement>(".tabs a")];
const partOf: Record<string, string> = {
  systems: "experience",
  projects: "experience",
  toolbox: "experience",
};

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = partOf[entry.target.id] ?? entry.target.id;
      for (const tab of tabs) {
        if (tab.hash === `#${id}`) tab.setAttribute("aria-current", "true");
        else tab.removeAttribute("aria-current");
      }
    }
  },
  { rootMargin: "-45% 0px -54% 0px" },
);
document.querySelectorAll("main > section").forEach((s) => observer.observe(s));
