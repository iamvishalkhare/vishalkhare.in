// On small screens each job folds away behind its heading. On desktop they are always open.
import { small } from "./env";

const jobs = [...document.querySelectorAll<HTMLElement>(".job")];
const all = document.querySelector<HTMLButtonElement>(".all")!;
const isOpen = (job: HTMLElement) => job.classList.contains("open");

const label = () => {
  const open = jobs.every(isOpen);
  all.textContent = open ? "Close all" : "Open all";
  all.setAttribute("aria-expanded", String(open));
};
const set = (job: HTMLElement, open: boolean) => {
  job.classList.toggle("open", open);
  job.querySelector("button")!.setAttribute("aria-expanded", String(open));
  label();
};

for (const job of jobs)
  job.querySelector("button")!.addEventListener("click", () => set(job, !isOpen(job)));
all.addEventListener("click", () => {
  const open = !jobs.every(isOpen);
  jobs.forEach((job) => set(job, open));
});

// "See the full role" links, and links shared with a #job-… address, open their job.
const openTarget = () => {
  const job = jobs.find((j) => `#${j.id}` === location.hash);
  if (job && small.matches) set(job, true);
};
addEventListener("hashchange", openTarget);
document.querySelectorAll<HTMLAnchorElement>('a[href^="#job-"]').forEach((a) =>
  a.addEventListener("click", () =>
    set(
      jobs.find((j) => `#${j.id}` === a.hash)!,
      true,
    ),
  ),
);
openTarget();
