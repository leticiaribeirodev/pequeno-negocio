// ── Scroll reveal ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── Form submit ──
function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-btn');
  btn.textContent = '✓ Solicitação enviada!';
  btn.style.background = '#25D366';
  setTimeout(() => {
    btn.textContent = 'Solicitar diagnóstico gratuito';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}
