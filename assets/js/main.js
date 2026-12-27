// 首页轮播
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dots span');
  if (!slides.length) return;
  let cur = 0, timer = null;
  function show(i) {
    slides.forEach((s, k) => s.classList.toggle('active', k === i));
    dots.forEach((d, k) => d.classList.toggle('active', k === i));
    cur = i;
  }
  function next() { show((cur + 1) % slides.length); }
  function play() { timer = setInterval(next, 5000); }
  dots.forEach((d, i) => d.addEventListener('click', () => { show(i); clearInterval(timer); play(); }));
  play();
})();
