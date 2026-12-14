const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 50) {
      el.classList.add('active');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

const form = document.getElementById('bookingForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const success = document.getElementById('success');

    if (!name || !phone) {
      success.textContent = 'Введите имя и телефон';
      success.style.color = '#c9a9a6';
      return;
    }
    success.textContent = 'Заявка отправлена. Ждите звонка.';
    success.style.color = '#1a1a1a';
    form.reset();
  });
}
