export {};

// Shows the floating "Back to top" button on desktop once the hero has scrolled away.
const button = document.querySelector(".to-top")!;
new IntersectionObserver(([entry]) => button.classList.toggle("on", !entry.isIntersecting)).observe(
  document.querySelector(".hero")!,
);
