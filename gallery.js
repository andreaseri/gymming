// Arrow buttons and edge fades for the screenshot strips (mouse users can't swipe)
document.querySelectorAll('.gallery').forEach((gallery) => {
  const strip = gallery.querySelector('.shots');
  const paddles = gallery.querySelector('.paddles');
  const prev = gallery.querySelector('.prev');
  const next = gallery.querySelector('.next');
  const step = () => strip.firstElementChild.getBoundingClientRect().width + 12;

  const update = () => {
    const max = strip.scrollWidth - strip.clientWidth;
    const atStart = strip.scrollLeft <= 1;
    const atEnd = strip.scrollLeft >= max - 1;
    paddles.hidden = max <= 1;
    prev.disabled = atStart;
    next.disabled = atEnd;
    gallery.classList.toggle('more-left', !atStart);
    gallery.classList.toggle('more-right', !atEnd);
  };

  prev.addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => strip.scrollBy({ left: step(), behavior: 'smooth' }));
  strip.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
});
