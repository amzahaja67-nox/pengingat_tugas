function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}

function isMobileViewport() {
  return mobileViewportQuery.matches;
}

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function parseLocalDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/* Cached Lucide SVG Icon Builder (avoids repeated full-DOM scans) */
function createIcon(name, className) {
  let template = iconSvgCache.get(name);
  if (!template && window.lucide) {
    const pascalName = name.replace(/(^|-)([a-z0-9])/g, (_, __, ch) => ch.toUpperCase());
    if (typeof lucide.createElement === 'function' && lucide.icons && lucide.icons[pascalName]) {
      template = lucide.createElement(lucide.icons[pascalName]);
      iconSvgCache.set(name, template);
    } else {
      const probe = document.createElement('span');
      const placeholder = document.createElement('i');
      placeholder.setAttribute('data-lucide', name);
      probe.appendChild(placeholder);
      lucide.createIcons({ root: probe });
      const svg = probe.querySelector('svg');
      if (svg) {
        template = svg;
        iconSvgCache.set(name, template);
      }
    }
  }

  if (template) {
    const clone = template.cloneNode(true);
    if (className) clone.classList.add(...className.split(/\s+/).filter(Boolean));
    return clone;
  }

  const fallback = document.createElement('i');
  fallback.setAttribute('data-lucide', name);
  if (className) fallback.className = className;
  return fallback;
}

function makeButton(className, label, iconName, action, taskId) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-label', label);
  if (action) button.dataset.taskAction = action;
  if (taskId !== undefined) button.dataset.taskId = String(taskId);
  if (iconName) button.appendChild(createIcon(iconName));
  return button;
}


function animateCount(element, value, suffix = '') {
  if (countValues.get(element) === value) return;
  countValues.set(element, value);

  const previousFrame = countAnimations.get(element);
  if (previousFrame) window.cancelAnimationFrame(previousFrame);
  const startValue = Number.parseInt(element.textContent, 10) || 0;
  if (prefersReducedMotion() || startValue === value) {
    countAnimations.delete(element);
    element.textContent = `${value}${suffix}`;
    return;
  }

  const startTime = performance.now();
  const duration = 220;
  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${Math.round(startValue + (value - startValue) * eased)}${suffix}`;
    if (progress < 1) countAnimations.set(element, window.requestAnimationFrame(update));
    else countAnimations.delete(element);
  }
  countAnimations.set(element, window.requestAnimationFrame(update));
}

function formatDeadline(dateString, timeString) {
  const parts = [];
  if (dateString) {
    parts.push(shortDateFormatter.format(parseLocalDate(dateString)));
  }
  if (timeString) parts.push(timeString.replace(':', '.'));
  return parts.join(' · ');
}


function setTheme(theme, persist = true) {
  if (persist && !prefersReducedMotion()) {
    window.clearTimeout(themeTransitionTimeout);
    document.body.classList.add('is-theme-switching');
    themeTransitionTimeout = window.setTimeout(() => {
      document.body.classList.remove('is-theme-switching');
    }, 240);
  }
  document.body.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#0b1120' : '#f7f9fc');
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    const isActive = button.dataset.themeOption === theme;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  if (persist) localStorage.setItem('azkaThemePreference', theme);
}

function showToast(message, variant = 'success') {
  window.clearTimeout(toastTimeout);
  toastRegion.replaceChildren();

  const iconMap = {
    success: 'circle-check',
    info: 'info',
    danger: 'trash-2',
    warning: 'alert-circle'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast--${variant}`;
  toast.setAttribute('role', 'status');

  const iconWrap = document.createElement('span');
  iconWrap.className = 'toast-icon';
  iconWrap.appendChild(createIcon(iconMap[variant] || 'circle-check'));

  const text = document.createElement('span');
  text.textContent = message;

  toast.append(iconWrap, text);
  toast.addEventListener('click', () => {
    window.clearTimeout(toastTimeout);
    toast.classList.add('toast-out');
    window.setTimeout(() => toast.remove(), 145);
  });

  toastRegion.appendChild(toast);
  toastTimeout = window.setTimeout(() => {
    toast.classList.add('toast-out');
    window.setTimeout(() => toast.remove(), 145);
  }, 2200);
}

function triggerHaptic(duration) {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(duration);
}
