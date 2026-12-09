/* Pull-to-Refresh Controller (Android Touch & Desktop Mouse) */
function getPageScrollTop() {
  return Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, document.body.scrollTop || 0);
}

function hasOpenDialog() {
  return allDialogs.some((dialog) => dialog && dialog.open);
}

function hasScrolledAncestor(target) {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.scrollTop > 0) return true;
    node = node.parentElement;
  }
  return false;
}

function isBlockedPullTarget(target, source) {
  if (!(target instanceof Element)) return true;
  const blockedSelector = source === 'mouse'
    ? 'input, textarea, select, button, a, label, [contenteditable="true"], dialog, .topbar, .bottom-nav, .ui-popover, .toast-region, .filter-chips, .time-wheel-col'
    : 'input, textarea, select, [contenteditable="true"], dialog, .topbar, .bottom-nav, .ui-popover, .toast-region, .filter-chips, .time-wheel-col';
  return Boolean(target.closest(blockedSelector));
}

function canStartPullToRefresh(target, source) {
  if (ptrState.isRefreshing) return false;
  if (document.body.classList.contains('is-booting')) return false;
  if (hasOpenDialog()) return false;
  if (activePopover && !activePopover.hidden) return false;
  if (getPageScrollTop() > 0) return false;
  if (isBlockedPullTarget(target, source)) return false;
  if (hasScrolledAncestor(target)) return false;
  if (source === 'mouse' && window.getSelection && window.getSelection().toString().trim()) return false;
  return true;
}

function applyPtrVisuals(distance, { settling = false } = {}) {
  const clamped = Math.max(0, Math.min(PTR_MAX_PULL, distance));
  const progress = Math.min(1, clamped / PTR_TRIGGER_DISTANCE);
  const pillY = clamped > 0 ? clamped - 44 : -48;
  const pillOpacity = clamped > 0 ? Math.min(1, progress * 1.35) : 0;
  const pillScale = 0.92 + 0.08 * progress;
  const contentY = Math.round(clamped * 0.72 * 10) / 10;

  ptrIndicator.classList.toggle('is-settling', settling);
  appShell.classList.toggle('is-ptr-settling', settling);

  if (clamped > 0 || ptrState.isRefreshing) {
    ptrIndicator.classList.add('is-active');
    appShell.classList.add('is-ptr-active');
    ptrIndicator.setAttribute('aria-hidden', 'false');
  }

  ptrIndicator.style.opacity = String(Math.round(pillOpacity * 1000) / 1000);
  ptrIndicator.style.transform = `translate3d(0, ${Math.round(pillY * 10) / 10}px, 0) scale(${Math.round(pillScale * 1000) / 1000})`;
  appShell.style.transform = contentY > 0 ? `translate3d(0, ${contentY}px, 0)` : 'translate3d(0, 0, 0)';

  if (!ptrState.isRefreshing) {
    const ready = clamped >= PTR_TRIGGER_DISTANCE;
    if (ready !== ptrState.isReady) {
      ptrState.isReady = ready;
      ptrIndicator.classList.toggle('is-ready', ready);
      ptrLabel.textContent = ready ? 'Lepaskan untuk memperbarui' : 'Tarik untuk memuat ulang';
      if (ready) triggerHaptic(6);
    }
  }
}

function schedulePtrVisualUpdate() {
  if (ptrState.rafId) return;
  ptrState.rafId = window.requestAnimationFrame(() => {
    ptrState.rafId = 0;
    if (!ptrState.isPulling || ptrState.isRefreshing) return;
    applyPtrVisuals(ptrState.pullDistance, { settling: false });
  });
}

function clearPtrStyles() {
  if (ptrState.rafId) {
    window.cancelAnimationFrame(ptrState.rafId);
    ptrState.rafId = 0;
  }
  if (ptrState.settleTimer) {
    window.clearTimeout(ptrState.settleTimer);
    ptrState.settleTimer = 0;
  }
  ptrState.pullDistance = 0;
  ptrState.isReady = false;
  ptrIndicator.classList.remove('is-active', 'is-settling', 'is-ready', 'is-refreshing', 'is-done');
  ptrIndicator.setAttribute('aria-hidden', 'true');
  ptrIndicator.style.opacity = '';
  ptrIndicator.style.transform = '';
  ptrLabel.textContent = 'Tarik untuk memuat ulang';
  appShell.classList.remove('is-ptr-active', 'is-ptr-settling');
  appShell.style.transform = '';
}

function collapsePtrIndicator(onComplete = null) {
  if (ptrState.settleTimer) {
    window.clearTimeout(ptrState.settleTimer);
    ptrState.settleTimer = 0;
  }
  applyPtrVisuals(0, { settling: true });
  const duration = prefersReducedMotion() ? 0 : 255;
  ptrState.settleTimer = window.setTimeout(() => {
    ptrState.settleTimer = 0;
    clearPtrStyles();
    if (onComplete) onComplete();
  }, duration);
}

function executePullRefresh() {
  if (ptrState.isRefreshing) return;
  ptrState.isRefreshing = true;
  ptrState.isReady = false;

  ptrIndicator.classList.remove('is-ready', 'is-done');
  ptrIndicator.classList.add('is-refreshing');
  ptrLabel.textContent = 'Memperbarui data...';
  applyPtrVisuals(PTR_HOLD_DISTANCE, { settling: true });
  triggerHaptic(10);

  const startedAt = performance.now();
  let failed = false;

  window.requestAnimationFrame(() => {
    try {
      refreshAppData();
    } catch {
      failed = true;
    }

    const elapsed = performance.now() - startedAt;
    const minWait = prefersReducedMotion() ? 0 : Math.max(0, PTR_MIN_DURATION_MS - elapsed);

    ptrState.settleTimer = window.setTimeout(() => {
      ptrState.settleTimer = 0;
      if (failed) {
        collapsePtrIndicator(() => {
          ptrState.isRefreshing = false;
          showToast('Gagal memuat ulang data.', 'danger');
        });
        return;
      }

      ptrIndicator.classList.remove('is-refreshing');
      ptrIndicator.classList.add('is-done');
      ptrLabel.textContent = 'Data diperbarui';
      triggerHaptic(6);

      const doneHold = prefersReducedMotion() ? 0 : PTR_DONE_DISPLAY_MS;
      ptrState.settleTimer = window.setTimeout(() => {
        ptrState.settleTimer = 0;
        collapsePtrIndicator(() => {
          ptrState.isRefreshing = false;
        });
      }, doneHold);
    }, minWait);
  });
}

function resetPtrTracking() {
  ptrState.tracking = false;
  ptrState.isPulling = false;
  ptrState.source = null;
  document.body.classList.remove('is-ptr-dragging');
}

function finishPullGesture(cancelled = false) {
  const wasPulling = ptrState.isPulling;
  const distance = ptrState.pullDistance;
  resetPtrTracking();

  if (ptrState.rafId) {
    window.cancelAnimationFrame(ptrState.rafId);
    ptrState.rafId = 0;
  }
  if (!wasPulling || ptrState.isRefreshing) return;

  if (!cancelled && distance >= PTR_TRIGGER_DISTANCE) {
    executePullRefresh();
  } else {
    collapsePtrIndicator();
  }
}

function bindPullToRefresh() {
  if (!appShell || !ptrIndicator || !ptrLabel) return;

  window.addEventListener('touchstart', (event) => {
    ptrState.lastTouchTime = Date.now();
    if (event.touches.length !== 1) {
      if (ptrState.isPulling) finishPullGesture(true);
      else resetPtrTracking();
      return;
    }
    if (!canStartPullToRefresh(event.target, 'touch')) return;
    const touch = event.touches[0];
    ptrState.tracking = true;
    ptrState.isPulling = false;
    ptrState.source = 'touch';
    ptrState.startX = touch.clientX;
    ptrState.startY = touch.clientY;
    ptrState.pullDistance = 0;
  }, { passive: true });

  window.addEventListener('touchmove', (event) => {
    if (!ptrState.tracking || ptrState.source !== 'touch' || ptrState.isRefreshing) return;
    if (event.touches.length !== 1) {
      finishPullGesture(true);
      return;
    }
    const touch = event.touches[0];
    const deltaX = touch.clientX - ptrState.startX;
    const deltaY = touch.clientY - ptrState.startY;

    if (!ptrState.isPulling) {
      if (getPageScrollTop() > 0 || deltaY < 0) {
        resetPtrTracking();
        return;
      }
      if (Math.abs(deltaX) > PTR_ACTIVATION_SLOP && Math.abs(deltaX) >= deltaY) {
        resetPtrTracking();
        return;
      }
      if (deltaY > PTR_ACTIVATION_SLOP && deltaY > Math.abs(deltaX) * 1.4) {
        ptrState.isPulling = true;
        touchStart = null;
        if (ptrState.settleTimer) {
          window.clearTimeout(ptrState.settleTimer);
          ptrState.settleTimer = 0;
        }
      } else {
        return;
      }
    }

    if (event.cancelable) event.preventDefault();
    const effectiveDelta = Math.max(0, deltaY - PTR_ACTIVATION_SLOP);
    ptrState.pullDistance = effectiveDelta > 0 ? PTR_MAX_PULL * (1 - Math.exp(-effectiveDelta / 150)) : 0;
    schedulePtrVisualUpdate();
  }, { passive: false });

  window.addEventListener('touchend', () => {
    if (ptrState.source !== 'touch') return;
    finishPullGesture(false);
  }, { passive: true });

  window.addEventListener('touchcancel', () => {
    if (ptrState.source !== 'touch') return;
    finishPullGesture(true);
  }, { passive: true });

  window.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    if (Date.now() - ptrState.lastTouchTime < 600) return;
    if (!canStartPullToRefresh(event.target, 'mouse')) return;
    ptrState.tracking = true;
    ptrState.isPulling = false;
    ptrState.source = 'mouse';
    ptrState.startX = event.clientX;
    ptrState.startY = event.clientY;
    ptrState.pullDistance = 0;
  });

  window.addEventListener('mousemove', (event) => {
    if (!ptrState.tracking || ptrState.source !== 'mouse' || ptrState.isRefreshing) return;
    if ((event.buttons & 1) === 0) {
      finishPullGesture(true);
      return;
    }
    const deltaX = event.clientX - ptrState.startX;
    const deltaY = event.clientY - ptrState.startY;

    if (!ptrState.isPulling) {
      if (getPageScrollTop() > 0 || deltaY < 0) {
        resetPtrTracking();
        return;
      }
      if (Math.abs(deltaX) > PTR_ACTIVATION_SLOP && Math.abs(deltaX) >= deltaY) {
        resetPtrTracking();
        return;
      }
      if (deltaY > PTR_ACTIVATION_SLOP && deltaY > Math.abs(deltaX) * 1.5) {
        ptrState.isPulling = true;
        document.body.classList.add('is-ptr-dragging');
        if (ptrState.settleTimer) {
          window.clearTimeout(ptrState.settleTimer);
          ptrState.settleTimer = 0;
        }
      } else {
        return;
      }
    }

    event.preventDefault();
    const effectiveDelta = Math.max(0, deltaY - PTR_ACTIVATION_SLOP);
    ptrState.pullDistance = effectiveDelta > 0 ? PTR_MAX_PULL * (1 - Math.exp(-effectiveDelta / 150)) : 0;
    schedulePtrVisualUpdate();
  });

  window.addEventListener('mouseup', () => {
    if (ptrState.source !== 'mouse') return;
    finishPullGesture(false);
  });

  window.addEventListener('blur', () => {
    if (ptrState.tracking || ptrState.isPulling) finishPullGesture(true);
  });
}
