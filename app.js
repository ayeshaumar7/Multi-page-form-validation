document.addEventListener('DOMContentLoaded', () => {
  // Populate footer copyright year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // =========================================================================
  // 1. ANIMATED MOBILE HAMBURGER MENU
  // =========================================================================
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  let drawerOpen = false;

  function openDrawer() {
    if (!hamburgerBtn || !mobileDrawer) return;
    drawerOpen = true;
    hamburgerBtn.classList.add('menu-active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('is-open');
  }

  function closeDrawer() {
    if (!hamburgerBtn || !mobileDrawer) return;
    drawerOpen = false;
    hamburgerBtn.classList.remove('menu-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      drawerOpen ? closeDrawer() : openDrawer();
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && drawerOpen) {
      closeDrawer();
    }
  });

  // =========================================================================
  // 2. PERSISTENT DARK / LIGHT THEME TOGGLE (localStorage)
  // =========================================================================
  const themeToggle = document.getElementById('theme-toggle');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const root = document.documentElement;
      const isDark = root.classList.contains('dark');

      if (isDark) {
        root.classList.remove('dark');
        localStorage.setItem('atelier-verdant-theme', 'light');
      } else {
        root.classList.add('dark');
        localStorage.setItem('atelier-verdant-theme', 'dark');
      }
    });
  }

  // =========================================================================
  // 3. CONTACT FORM VALIDATION (Real-Time + Submit + Editorial Success)
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  const inputName = document.getElementById('input-name');
  const inputEmail = document.getElementById('input-email');
  const inputMessage = document.getElementById('input-message');

  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');
  const charCounter = document.getElementById('char-counter');

  const successCard = document.getElementById('form-success-card');
  const successDetails = document.getElementById('form-success-details');
  const sendAnotherBtn = document.getElementById('send-another-btn');

  const touched = {
    name: false,
    email: false,
    message: false,
  };

  function applyFieldFeedback(inputEl, errorEl, errorMessageText) {
    if (errorMessageText) {
      inputEl.setAttribute('aria-invalid', 'true');
      inputEl.classList.remove('border-sage-200', 'dark:border-sage-800', 'focus:ring-sage-600', 'dark:focus:ring-sage-500', 'focus:border-sage-600');
      inputEl.classList.add('border-tomato', 'dark:border-tomato-dark', 'focus:ring-tomato', 'focus:border-tomato');

      errorEl.innerHTML = `
        <svg class="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
        </svg>
        <span>${errorMessageText}</span>
      `;
      errorEl.classList.remove('hidden');
      return false;
    } else {
      inputEl.removeAttribute('aria-invalid');
      inputEl.classList.remove('border-tomato', 'dark:border-tomato-dark', 'focus:ring-tomato', 'focus:border-tomato');
      inputEl.classList.add('border-sage-200', 'dark:border-sage-800', 'focus:ring-sage-600', 'dark:focus:ring-sage-500', 'focus:border-sage-600');

      errorEl.textContent = '';
      errorEl.classList.add('hidden');
      return true;
    }
  }

  function checkName() {
    const val = inputName.value.trim();
    if (!val) return applyFieldFeedback(inputName, errorName, 'Full name is required.');
    if (val.length < 3) return applyFieldFeedback(inputName, errorName, 'Please enter at least 3 characters.');
    return applyFieldFeedback(inputName, errorName, '');
  }

  function checkEmail() {
    const val = inputEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) return applyFieldFeedback(inputEmail, errorEmail, 'Email address is required.');
    if (!emailPattern.test(val)) return applyFieldFeedback(inputEmail, errorEmail, 'Please enter a valid email address (e.g., name@domain.com).');
    return applyFieldFeedback(inputEmail, errorEmail, '');
  }

  function checkMessage() {
    const val = inputMessage.value.trim();
    if (!val) return applyFieldFeedback(inputMessage, errorMessage, 'Please enter a message.');
    if (val.length < 15) {
      const remaining = 15 - val.length;
      return applyFieldFeedback(inputMessage, errorMessage, `Please write at least 15 characters (${remaining} more needed).`);
    }
    return applyFieldFeedback(inputMessage, errorMessage, '');
  }

  inputName.addEventListener('blur', () => {
    touched.name = true;
    checkName();
  });
  inputName.addEventListener('input', () => {
    if (touched.name) checkName();
  });

  inputEmail.addEventListener('blur', () => {
    touched.email = true;
    checkEmail();
  });
  inputEmail.addEventListener('input', () => {
    if (touched.email) checkEmail();
  });

  inputMessage.addEventListener('blur', () => {
    touched.message = true;
    checkMessage();
  });
  inputMessage.addEventListener('input', () => {
    const len = inputMessage.value.trim().length;
    if (charCounter) {
      charCounter.textContent = `${len} / 15 min characters`;
      if (len >= 15) {
        charCounter.classList.remove('text-sage-muted', 'dark:text-sage-400');
        charCounter.classList.add('text-sage-600', 'dark:text-sage-500', 'font-semibold');
      } else {
        charCounter.classList.add('text-sage-muted', 'dark:text-sage-400');
        charCounter.classList.remove('text-sage-600', 'dark:text-sage-500', 'font-semibold');
      }
    }
    if (touched.message) checkMessage();
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    touched.name = true;
    touched.email = true;
    touched.message = true;

    const validName = checkName();
    const validEmail = checkEmail();
    const validMessage = checkMessage();

    if (validName && validEmail && validMessage) {
      const senderName = inputName.value.trim();
      const senderEmail = inputEmail.value.trim();

      if (successDetails) {
        successDetails.textContent = `Thank you, ${senderName}. Your message (${senderEmail}) passed validation with no backend required.`;
      }
      contactForm.classList.add('hidden');
      if (successCard) successCard.classList.remove('hidden');

      contactForm.reset();
      touched.name = false;
      touched.email = false;
      touched.message = false;
      if (charCounter) {
        charCounter.textContent = '0 / 15 min characters';
        charCounter.classList.add('text-sage-muted', 'dark:text-sage-400');
        charCounter.classList.remove('text-sage-600', 'dark:text-sage-500', 'font-semibold');
      }
    } else {
      if (!validName) inputName.focus();
      else if (!validEmail) inputEmail.focus();
      else if (!validMessage) inputMessage.focus();
    }
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
      if (successCard) successCard.classList.add('hidden');
      contactForm.classList.remove('hidden');
      inputName.focus();
    });
  }
});