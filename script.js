const $ = (selector, all = false) => all ? [...document.querySelectorAll(selector)] : document.querySelector(selector);

const smoothScroll = () => {
  const links = $(".site-nav a[href*='#']", true);
  links.forEach(link => {
    if (!link.hash) return;
    link.addEventListener('click', event => {
      event.preventDefault();
      const target = document.querySelector(link.hash);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 90,
          behavior: 'smooth'
        });
      }
    });
  });
};

const updateActiveNav = () => {
  const sections = document.querySelectorAll('section[id]');
  const scrollPosition = window.scrollY + 100;
  sections.forEach(section => {
    const id = section.id;
    const navLink = document.querySelector(`.site-nav a[href*="#${id}"]`);
    if (!navLink) return;
    if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
      navLink.classList.add('active');
    } else {
      navLink.classList.remove('active');
    }
  });
};

const stickyHeader = () => {
  const header = $('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll);
};

const initProductCards = () => {
  const cards = $('.product-card', true);
  if (!cards.length) return;
  cards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('selected');
    });
  });
};

const initSubscriberValidation = () => {
  const form = $('.newsletter-form');
  if (!form) return;

  const fullName = form.querySelector('#full-name');
  const email = form.querySelector('#email');
  const category = form.querySelector('#category');
  const consent = form.querySelector('#consent');
  const frequencyInputs = form.querySelectorAll('input[name="frequency"]');

  const nameError = form.querySelector('#name-error');
  const emailError = form.querySelector('#email-error');
  const categoryError = form.querySelector('#category-error');
  const frequencyError = form.querySelector('#frequency-error');
  const consentError = form.querySelector('#consent-error');
  const frequencyFieldset = form.querySelector('.frequency-group');
  const consentLabel = form.querySelector('#consent-group');

  const validateName = () => {
    const isValid = fullName.value.trim().length > 0;
    fullName.classList.toggle('invalid-input', !isValid);
    nameError.style.display = isValid ? 'none' : 'block';
    return isValid;
  };

  const validateEmail = () => {
    const value = email.value.trim();
    if (value.length === 0) {
      email.classList.add('invalid-input');
      emailError.textContent = 'Email is required.';
      emailError.style.display = 'block';
      return false;
    }

    const atIndex = value.indexOf('@');
    if (atIndex === -1) {
      email.classList.add('invalid-input');
      emailError.textContent = 'Email must contain @ symbol.';
      emailError.style.display = 'block';
      return false;
    }

    const domain = value.slice(atIndex + 1);
    const dotIndex = domain.lastIndexOf('.');

    const hasDotInDomain = dotIndex > 0;
    const validExtensionLength = hasDotInDomain && (domain.length - 1 - dotIndex) >= 2;

    if (!hasDotInDomain || !validExtensionLength) {
      email.classList.add('invalid-input');
      emailError.textContent = 'Email must contain a domain with a dot (e.g., .com).';
      emailError.style.display = 'block';
      return false;
    }

    email.classList.remove('invalid-input');
    emailError.style.display = 'none';
    return true;
  };

  const validateCategory = () => {
    const isValid = category.value.trim().length > 0;
    category.classList.toggle('invalid-input', !isValid);
    categoryError.style.display = isValid ? 'none' : 'block';
    return isValid;
  };

  const validateFrequency = () => {
    const isValid = [...frequencyInputs].some(input => input.checked);
    frequencyFieldset.classList.toggle('invalid-fieldset', !isValid);
    frequencyError.style.display = isValid ? 'none' : 'block';
    return isValid;
  };

  const successMessage = form.querySelector('#success-message');

  const hideSuccessMessage = () => {
    if (successMessage) {
      successMessage.style.display = 'none';
    }
  };

  const showSuccessMessage = () => {
    if (successMessage) {
      successMessage.style.display = 'block';
    }
  };

  const validateConsent = () => {
    const isValid = consent.checked;
    consentLabel.classList.toggle('invalid-checkbox', !isValid);
    consentError.style.display = isValid ? 'none' : 'block';
    return isValid;
  };

  form.addEventListener('submit', event => {
    const validName = validateName();
    const validEmail = validateEmail();
    const validCategory = validateCategory();
    const validFrequency = validateFrequency();
    const validConsent = validateConsent();

    if (validName && validEmail && validCategory && validFrequency && validConsent) {
      event.preventDefault();
      showSuccessMessage();
      form.reset();
      fullName.classList.remove('invalid-input');
      email.classList.remove('invalid-input');
      category.classList.remove('invalid-input');
      frequencyFieldset.classList.remove('invalid-fieldset');
      consentLabel.classList.remove('invalid-checkbox');
      return;
    }

    event.preventDefault();
    hideSuccessMessage();
    if (!validName) fullName.focus();
  });

  fullName.addEventListener('input', () => {
    hideSuccessMessage();
    validateName();
  });
  email.addEventListener('input', validateEmail);
  category.addEventListener('change', validateCategory);
  frequencyInputs.forEach(input => input.addEventListener('change', validateFrequency));
  consent.addEventListener('change', validateConsent);
};

const init = () => {
  smoothScroll();
  stickyHeader();
  updateActiveNav();
  initProductCards();
  initSubscriberValidation();
  window.addEventListener('scroll', updateActiveNav);
};

document.addEventListener('DOMContentLoaded', init);