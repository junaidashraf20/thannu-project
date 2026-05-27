const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const galleryCards = document.querySelectorAll('.gallery-card');
const modal = document.getElementById('imageModal');
const modalImg = modal.querySelector('img');
const modalClose = modal.querySelector('.modal-close');

menuToggle?.addEventListener('click', () => {
  siteNav?.classList.toggle('open');
});

galleryCards.forEach((card) => {
  card.addEventListener('click', () => {
    const image = card.querySelector('img');
    if (!image) return;
    modalImg.src = image.src;
    modalImg.alt = image.alt;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  });
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  }
});
