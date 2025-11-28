const revealItems = document.querySelectorAll('.reveal');
const modal = document.getElementById('bookingModal');
const openButtons = document.querySelectorAll('[data-open-modal]');
const closeButtons = document.querySelectorAll('[data-close-modal], .modal__close');
const forms = document.querySelectorAll('.booking-form');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });

revealItems.forEach(el => observer.observe(el));

openButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    modal.classList.add('open');
  });
});

closeButtons.forEach(btn => {
  btn.addEventListener('click', () => modal.classList.remove('open'));
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('open');
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

forms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Заявка отправлена! Мы перезвоним, чтобы подтвердить время.');
    form.reset();
    modal.classList.remove('open');
  });
});
