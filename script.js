const portfolioSwiper = new Swiper(".portfolio__swiper", {
  slidesPerView: 1.2,
  spaceBetween: 20,
  loop: true,
  loopAdditionalSlides: 4,    
  watchSlidesProgress: true,
  preloadImages: true,
  speed: 5000,
  grabCursor: true,

  autoplay: {
    delay: 0,
    disableOnInteraction: false,    
  },

  breakpoints: {
    640:  { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});
const portfolioBox = document.querySelector(".portfolio__swiper");

portfolioBox.addEventListener("mouseenter", () => {
  portfolioSwiper.autoplay.stop();
  const currentPosition = portfolioSwiper.getTranslate();
  portfolioSwiper.setTranslate(currentPosition);      
  portfolioSwiper.setTransition(0);                   
});

portfolioBox.addEventListener("mouseleave", () => {
  portfolioSwiper.animating = false;                       
  portfolioSwiper.autoplay.start();
  portfolioSwiper.slideNext(portfolioSwiper.params.speed);
});
//////////
const modal = document.getElementById('bookingModal');
const form = document.getElementById('bookingForm');
const statusEl = document.getElementById('bookingStatus');

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.showModal();
  });
});

modal.querySelector('[data-close-modal]').addEventListener('click', () => modal.close());

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Надсилаємо…';

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (res.ok) {
      statusEl.textContent = 'Заявку надіслано. Скоро зв’яжемося з вами.';
      statusEl.style.color = '#7ddc9a';
      form.reset();
      setTimeout(() => modal.close(), 2500);
    } else {
      throw new Error();
    }
  } catch {
    statusEl.textContent = 'Не вдалося надіслати. Спробуйте ще раз або зателефонуйте.';
    statusEl.style.color = '#e0566f';
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const navList = document.querySelector('.logo__list');

  if (!burger || !navList) return;

  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    burger.classList.toggle('is-open');
    navList.classList.toggle('is-open');
  });

  // Закривати меню при кліку по пункту навігації
  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      burger.classList.remove('is-open');
      navList.classList.remove('is-open');
    });
  });

  // Закривати меню при кліку поза ним
  document.addEventListener('click', (e) => {
    if (!navList.contains(e.target) && !burger.contains(e.target)) {
      burger.classList.remove('is-open');
      navList.classList.remove('is-open');
    }
  });
});

