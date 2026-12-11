document.addEventListener('DOMContentLoaded', () => {
  // Подсветка текущей страницы в общем меню.
  const currentPage = location.pathname.split('/').pop().replace('.html', '') || 'index';
  document.querySelectorAll('.main-nav a').forEach((link) => {
    if (link.dataset.page === currentPage) link.classList.add('active');
  });

  // Мобильное меню.
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
      menuButton.textContent = isOpen ? '×' : '☰';
    });
  }

  // Слайдер фотографий на главной странице.
  const track = document.querySelector('.slider-track');
  if (track) {
    const slides = Array.from(track.querySelectorAll('img'));
    const previousButton = document.querySelector('.slider-prev');
    const nextButton = document.querySelector('.slider-next');
    let position = 0;

    const visibleSlides = () => window.innerWidth < 620 ? 1 : window.innerWidth < 850 ? 2 : 3;
    const updateSlider = () => {
      const maxPosition = Math.max(0, slides.length - visibleSlides());
      position = Math.min(position, maxPosition);
      const slide = slides[position];
      const offset = slide ? slide.offsetLeft - track.offsetLeft : 0;
      track.style.transform = `translateX(-${offset}px)`;
      if (previousButton) previousButton.disabled = position === 0;
      if (nextButton) nextButton.disabled = position >= maxPosition;
    };

    previousButton?.addEventListener('click', () => {
      position = Math.max(0, position - 1);
      updateSlider();
    });
    nextButton?.addEventListener('click', () => {
      position = Math.min(slides.length - visibleSlides(), position + 1);
      updateSlider();
    });
    window.addEventListener('resize', updateSlider);
    window.addEventListener('load', updateSlider);
    updateSlider();
  }
});
