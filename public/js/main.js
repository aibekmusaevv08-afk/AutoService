// AutoService Pro — Негізгі JavaScript
// Муратжан Айбек Мусажанулы

// === БАҒ КАЛЬКУЛЯТОРЫ ===
function calculatePrice() {
  const serviceSelect = document.getElementById('calcService');
  const classSelect = document.getElementById('calcClass');
  const resultPrice = document.getElementById('resultPrice');

  if (!serviceSelect || !classSelect || !resultPrice) return;

  const serviceVal = serviceSelect.value;
  const classMultiplier = parseFloat(classSelect.value);

  if (!serviceVal) {
    resultPrice.textContent = '—';
    return;
  }

  const [min, max] = serviceVal.split(',').map(Number);
  const calcMin = Math.round(min * classMultiplier / 1000) * 1000;
  const calcMax = Math.round(max * classMultiplier / 1000) * 1000;

  resultPrice.textContent = `${calcMin.toLocaleString('ru-KZ')} – ${calcMax.toLocaleString('ru-KZ')} ₸`;
  resultPrice.style.animation = 'none';
  resultPrice.offsetHeight; // reflow
  resultPrice.style.animation = 'priceUpdate 0.3s ease';
}

// === НАВИГАЦИЯ СКРОЛЛ ЭФФЕКТІСІ ===
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 10, 15, 0.98)';
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
  } else {
    navbar.style.background = 'rgba(10, 10, 15, 0.85)';
    navbar.style.boxShadow = 'none';
  }
});

// === КАРТАЛАРДЫҢ АНИМАЦИЯСЫ (Intersection Observer) ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .info-item, .dash-stat').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'all 0.5s ease';
  observer.observe(card);
});

// === ФОРМА ВАЛИДАЦИЯСЫ ===
document.querySelectorAll('.booking-form, .auth-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    const inputs = form.querySelectorAll('input[required], select[required]');
    let valid = true;

    inputs.forEach(input => {
      input.style.borderColor = '';
      if (!input.value.trim()) {
        input.style.borderColor = 'rgba(255, 50, 50, 0.7)';
        input.style.boxShadow = '0 0 0 3px rgba(255, 50, 50, 0.15)';
        valid = false;
      }
    });

    if (!valid) {
      e.preventDefault();
      const firstInvalid = form.querySelector('input[required]:placeholder-shown, select[required]');
      if (firstInvalid) firstInvalid.focus();
    }
  });
});

// === НАВИГАЦИЯ ACTIVE LINK ===
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPath) {
    link.style.color = 'var(--accent)';
  }
});

// === КҮНДІ МИН МӘНГЕ ОРНАТУ ===
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// Price update animation style
const style = document.createElement('style');
style.textContent = `
  @keyframes priceUpdate {
    0% { transform: scale(1.1); color: #fff; }
    100% { transform: scale(1); color: var(--accent); }
  }
`;
document.head.appendChild(style);

console.log('🚗 AutoService Pro — Жүктелді. Муратжан Айбек Мусажанулы');
