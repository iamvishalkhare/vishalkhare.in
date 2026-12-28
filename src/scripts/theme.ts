export {};

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>(".theme")!;
const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;
const system = matchMedia("(prefers-color-scheme: dark)");

const apply = (dark: boolean) => {
  root.dataset.theme = dark ? "dark" : "light";
  meta.content = dark ? "#111111" : "#ffffff";
  button.setAttribute("aria-pressed", String(dark));
  dispatchEvent(new Event("themechange"));
};
const saved = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

button.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
button.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
  apply(dark);
});
// Until the visitor picks a theme, keep following their device.
system.addEventListener("change", (e) => {
  if (!saved()) apply(e.matches);
});
