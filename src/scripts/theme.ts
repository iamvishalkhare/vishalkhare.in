export {};

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>(".theme")!;
const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;

const apply = (dark: boolean) => {
  root.dataset.theme = dark ? "dark" : "light";
  meta.content = dark ? "#111111" : "#ffffff";
  button.setAttribute("aria-pressed", String(dark));
  dispatchEvent(new Event("themechange"));
};

button.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
button.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
  apply(dark);
});
