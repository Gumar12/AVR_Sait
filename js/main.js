// FAQ — закрытие других при открытии одного
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        document.querySelectorAll('.faq-item').forEach(other => {
          if (other !== item) other.removeAttribute('open');
        });
      }
    });
  });

  // Видео плейсхолдер
  document.querySelectorAll('.video-frame').forEach(frame => {
    frame.addEventListener('click', () => {
      alert('Здесь будет встроен ваш видео-плеер (YouTube embed, Vimeo или собственный плеер).');
    });
  });

  // ROI калькулятор
  function fmtKZT(n) {
    return '₸ ' + Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ');
  }
  function calcROI() {
    const acts = parseFloat(document.getElementById('roi-acts').value) || 0;
    const hours = parseFloat(document.getElementById('roi-hours').value) || 0;
    const rate = parseFloat(document.getElementById('roi-rate').value) || 0;
    const totalHours = acts * hours;
    const currentCost = totalHours * rate;
    const savings = currentCost * 0.95;
    document.getElementById('roi-current').textContent = fmtKZT(currentCost);
    document.getElementById('roi-hours-out').textContent = totalHours.toFixed(0) + ' ч';
    document.getElementById('roi-savings').textContent = fmtKZT(savings);
  }
  ['roi-acts', 'roi-hours', 'roi-rate'].forEach(id => {
    document.getElementById(id).addEventListener('input', calcROI);
  });
  calcROI();

  // Sticky CTA — показывать после scroll за hero, скрывать на финальном CTA
  const stickyCta = document.getElementById('sticky-cta');
  const finalCta = document.getElementById('cta');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const finalRect = finalCta.getBoundingClientRect();
    const finalVisible = finalRect.top < window.innerHeight && finalRect.bottom > 0;
    if (scrolled > 600 && !finalVisible) {
      stickyCta.classList.add('visible');
    } else {
      stickyCta.classList.remove('visible');
    }
  });

  // МОДАЛЬНЫЙ ПОПАП
  const modal = document.getElementById('demo-modal');
  const modalFormState = document.getElementById('modal-form-state');
  const modalSuccessState = document.getElementById('modal-success-state');
  const telegramUsername = 'Gumar321';

  function openModal() {
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    setTimeout(() => {
      const firstInput = modal.querySelector('input');
      if (firstInput && modalFormState.style.display !== 'none') firstInput.focus();
    }, 300);
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      modalFormState.style.display = '';
      modalSuccessState.style.display = 'none';
      modal.querySelector('form').reset();
    }, 300);
  }

  function buildDemoMessage(form) {
    const data = new FormData(form);
    const get = (key) => {
      const value = data.get(key);
      return value ? value.toString().trim() || 'Не указано' : 'Не указано';
    };

    return [
      'Новая заявка на демо AVR Верификатор',
      '',
      `Имя: ${get('name')}`,
      `Компания: ${get('company')}`,
      `Телефон: ${get('phone')}`,
      `Email: ${get('email')}`,
      `Страница: ${window.location.href}`
    ].join('\n');
  }

  function copyDemoMessage(message) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(message);
        return;
      }

      const field = document.createElement('textarea');
      field.value = message;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      document.body.removeChild(field);
    } catch (err) {
      console.warn('Не удалось скопировать заявку', err);
    }
  }

  function showDemoSuccess() {
    modalFormState.style.display = 'none';
    modalSuccessState.style.display = 'block';
    if (!modal.classList.contains('open')) {
      modal.classList.add('open');
      document.body.classList.add('modal-open');
    }
    setTimeout(closeModal, 5000);
  }

  function submitDemoRequest(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const message = buildDemoMessage(form);
    copyDemoMessage(message);
    window.open(`https://t.me/${telegramUsername}`, '_blank', 'noopener');
    showDemoSuccess();
    form.reset();
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
