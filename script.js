const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('is-open', !open);
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); } });

// Ensure hero background video plays reliably on iOS Safari regardless of reduced-motion settings.
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  heroVideo.muted = true;
  heroVideo.defaultMuted = true;
  heroVideo.playsInline = true;
  const tryPlay = () => {
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
    }
  };
  tryPlay();
  heroVideo.addEventListener('loadeddata', tryPlay);
  heroVideo.addEventListener('canplay', tryPlay);
  window.addEventListener('pageshow', tryPlay);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tryPlay();
  });
  // Fallback for iOS Low Power Mode: start playback on first user gesture.
  const unlock = () => {
    tryPlay();
    window.removeEventListener('touchstart', unlock);
    window.removeEventListener('click', unlock);
  };
  window.addEventListener('touchstart', unlock, { passive: true });
  window.addEventListener('click', unlock, { passive: true });
}

// Contact form submission via Formspree (AJAX)
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
if (contactForm && formStatus) {
  const submitBtn = contactForm.querySelector('.form-submit');
  const defaultBtnHtml = submitBtn.innerHTML;
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    formStatus.className = 'form-status';
    if (contactForm.action.includes('YOUR_FORM_ID')) {
      formStatus.classList.add('is-error');
      formStatus.textContent = '送信先（Formspree URL）が未設定です。設定後にお試しください。';
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = '送信中...';
    formStatus.textContent = '';
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      if (response.ok) {
        formStatus.classList.add('is-success');
        formStatus.textContent = 'お問い合わせありがとうございます。内容を確認のうえ、担当者よりご連絡いたします。';
        contactForm.reset();
      } else {
        const data = await response.json().catch(() => null);
        const msg = data && data.errors ? data.errors.map(e => e.message).join(' ') : '';
        formStatus.classList.add('is-error');
        formStatus.textContent = msg || '送信に失敗しました。時間をおいて再度お試しいただくか、お電話にてお問い合わせください。';
      }
    } catch {
      formStatus.classList.add('is-error');
      formStatus.textContent = '通信エラーが発生しました。ネットワークをご確認のうえ再度お試しください。';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = defaultBtnHtml;
    }
  });
}
