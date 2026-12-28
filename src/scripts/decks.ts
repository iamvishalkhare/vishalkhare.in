export {};

// Arrows and position dots for the swipeable cards. Swiping itself is plain CSS scroll snapping.
for (const deck of document.querySelectorAll<HTMLElement>(".deck")) {
  const row = deck.querySelector<HTMLElement>(".row")!;
  const cards = [...row.children] as HTMLElement[];
  const pips = [...deck.querySelectorAll(".pips i")];
  const previous = deck.querySelector<HTMLButtonElement>(".previous")!;
  const next = deck.querySelector<HTMLButtonElement>(".next")!;
  let current = 0;

  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const update = () => {
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    current = atEnd ? cards.length - 1 : Math.round(row.scrollLeft / (step() || 1));
    pips.forEach((pip, i) => pip.classList.toggle("on", i === current));
    previous.disabled = row.scrollLeft < 4;
    next.disabled = atEnd;
  };
  row.addEventListener("scroll", update, { passive: true });
  previous.addEventListener("click", () => row.scrollTo({ left: (current - 1) * step() }));
  next.addEventListener("click", () => row.scrollTo({ left: (current + 1) * step() }));
  new ResizeObserver(update).observe(row);
}
