const lightbox = document.querySelector('dialog');
const target = lightbox.querySelector('img');
const caption = lightbox.querySelector('figcaption');
let opener;
document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
  const photo = button.querySelector('img');
  opener = button;
  target.src = photo.getAttribute('src');
  target.alt = photo.alt;
  caption.textContent = button.parentElement.querySelector('figcaption').textContent;
  lightbox.showModal();
}));
lightbox.addEventListener('click', event => { if(event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('close', () => opener?.focus());
