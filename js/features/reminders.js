/* Schedule Reminder & Notification System (Platform-Compatible, Zero Duplicate) */
function formatReminderLeadLabel(minutes) {
  return minutes === 60 ? '1 jam' : `${minutes} menit`;
}

function canUseNativeBrowserNotifications() {
  return typeof window.Notification === 'function' && Boolean(window.isSecureContext);
}

function loadScheduleReminderPrefs() {
  const raw = localStorage.getItem('azkaScheduleReminderPrefs');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const lead = Number(parsed.leadMinutes);
        reminderPrefs = {
          enabled: parsed.enabled !== false,
          leadMinutes: VALID_REMINDER_LEADS.includes(lead) ? lead : 15
        };
        return;
      }
    } catch {
      // Fallback to defaults below
    }
  }
  reminderPrefs = { enabled: true, leadMinutes: 15 };
}

function saveScheduleReminderPrefs() {
  localStorage.setItem('azkaScheduleReminderPrefs', JSON.stringify(reminderPrefs));
}

function pruneSentScheduleReminders(nowMs = Date.now()) {
  const maxAgeMs = 36 * 60 * 60 * 1000;
  let pruned = false;
  const nextLog = {};
  const keys = Object.keys(sentScheduleReminders);
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    const ts = Number(sentScheduleReminders[key]);
    if (Number.isFinite(ts) && nowMs - ts < maxAgeMs) {
      nextLog[key] = ts;
    } else {
      pruned = true;
    }
  }
  sentScheduleReminders = nextLog;
  return pruned;
}

function loadSentScheduleReminders() {
  const raw = localStorage.getItem('azkaSentScheduleReminders');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      sentScheduleReminders = parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      sentScheduleReminders = {};
    }
  } else {
    sentScheduleReminders = {};
  }
  if (pruneSentScheduleReminders()) {
    localStorage.setItem('azkaSentScheduleReminders', JSON.stringify(sentScheduleReminders));
  }
}

function markScheduleReminderSent(occurrenceKey, nowMs = Date.now()) {
  sentScheduleReminders[occurrenceKey] = nowMs;
  pruneSentScheduleReminders(nowMs);
  localStorage.setItem('azkaSentScheduleReminders', JSON.stringify(sentScheduleReminders));
}

function buildReminderOccurrenceKey(item, dateStr) {
  return `${item.id}|${dateStr}|${item.startTime}`;
}

function getScheduleStartTimestamp(date, timeStr) {
  const totalMinutes = parseTimeToMinutes(timeStr);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes, 0, 0).getTime();
}

function getUpcomingReminderCandidates(now = new Date(), daysAhead = 2) {
  const leadMs = reminderPrefs.leadMinutes * 60 * 1000;
  const candidates = [];

  for (let offset = 0; offset < daysAhead; offset += 1) {
    const dateObj = addDays(now, offset);
    const dateStr = localDateString(dateObj);
    const items = getEffectiveSchedulesForDate(dateObj);

    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (item.status === 'cancelled') continue;
      const startMs = getScheduleStartTimestamp(dateObj, item.startTime);
      const triggerAtMs = startMs - leadMs;
      candidates.push({
        item,
        date: dateObj,
        dateStr,
        dayOffset: offset,
        startMs,
        triggerAtMs,
        occurrenceKey: buildReminderOccurrenceKey(item, dateStr)
      });
    }
  }

  return candidates.sort((a, b) => a.startMs - b.startMs);
}

function dismissScheduleReminderCard(card) {
  if (!card || !card.isConnected || card.classList.contains('is-leaving')) return;
  card.classList.add('is-leaving');
  const delay = prefersReducedMotion() ? 0 : 165;
  window.setTimeout(() => card.remove(), delay);
}

function showScheduleReminderCard(item, dateStr, minutesRemaining) {
  if (!scheduleReminderRegion) return;
  const subjectRec = resolveScheduleSubject(item);
  const subjectColor = item.subjectColor || subjectRec?.color || '#2563eb';
  const roomText = item.room || 'Ruangan belum diatur';
  const safeMins = Math.max(1, Math.round(minutesRemaining));
  const leadCopy = safeMins >= 58 && safeMins <= 62 ? '1 jam lagi' : `${safeMins} menit lagi`;

  const card = document.createElement('div');
  card.className = 'schedule-reminder-card';
  card.setAttribute('role', 'alert');
  card.style.setProperty('--subject-color', subjectColor);
  card.dataset.reminderKey = buildReminderOccurrenceKey(item, dateStr);

  const iconWrap = document.createElement('span');
  iconWrap.className = 'schedule-reminder-icon';
  iconWrap.appendChild(createIcon('bell-ring'));

  const copy = document.createElement('div');
  copy.className = 'schedule-reminder-copy';

  const eyebrow = document.createElement('p');
  eyebrow.className = 'schedule-reminder-eyebrow';
  eyebrow.textContent = `Pengingat Kuliah · ${leadCopy}`;

  const title = document.createElement('p');
  title.className = 'schedule-reminder-title';
  title.textContent = item.subject;

  const meta = document.createElement('p');
  meta.className = 'schedule-reminder-meta';
  meta.textContent = `${formatClock(item.startTime)} – ${formatClock(item.endTime)} · ${roomText}`;

  const actions = document.createElement('div');
  actions.className = 'schedule-reminder-actions';
  const link = document.createElement('a');
  link.className = 'schedule-reminder-link';
  link.href = '#/schedule';
  link.textContent = 'Lihat Jadwal';
  link.addEventListener('click', () => {
    selectedScheduleDate = dateStr;
    scheduleViewMode = 'daily';
    dismissScheduleReminderCard(card);
  });
  actions.appendChild(link);

  copy.append(eyebrow, title, meta, actions);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'schedule-reminder-close';
  closeBtn.setAttribute('aria-label', 'Tutup pengingat kuliah');
  closeBtn.appendChild(createIcon('x'));
  closeBtn.addEventListener('click', () => dismissScheduleReminderCard(card));

  card.append(iconWrap, copy, closeBtn);
  scheduleReminderRegion.appendChild(card);

  window.setTimeout(() => dismissScheduleReminderCard(card), 12000);
}

function dispatchScheduleReminder(candidate, nowMs = Date.now()) {
  const { item, dateStr, startMs, occurrenceKey } = candidate;
  if (sentScheduleReminders[occurrenceKey]) return false;

  markScheduleReminderSent(occurrenceKey, nowMs);
  const minutesRemaining = Math.max(1, Math.round((startMs - nowMs) / 60000));
  const roomText = item.room || 'Ruangan belum diatur';
  const lecturerText = item.lecturer || resolveScheduleSubject(item)?.lecturer || '';

  showScheduleReminderCard(item, dateStr, minutesRemaining);
  triggerHaptic([12, 60, 12]);

  if (canUseNativeBrowserNotifications() && window.Notification.permission === 'granted') {
    try {
      const leadCopy = minutesRemaining >= 58 && minutesRemaining <= 62 ? '1 jam lagi' : `${minutesRemaining} menit lagi`;
      const bodyParts = [
        `${formatClock(item.startTime)} – ${formatClock(item.endTime)}`,
        roomText,
        lecturerText
      ].filter(Boolean);
      const nativeNotif = new window.Notification(`Kuliah ${leadCopy}: ${item.subject}`, {
        body: bodyParts.join(' · '),
        icon: './Image/favicon.png',
        tag: occurrenceKey
      });
      nativeNotif.onclick = () => {
        window.focus();
        selectedScheduleDate = dateStr;
        scheduleViewMode = 'daily';
        location.hash = '#/schedule';
        nativeNotif.close();
      };
    } catch {
      // Fallback already shown via in-app reminder card
    }
  }

  return true;
}

function checkAndDispatchClassReminders(now = new Date()) {
  if (!reminderPrefs.enabled) return [];
  const nowMs = now.getTime();
  const candidates = getUpcomingReminderCandidates(now, 2);
  const dispatched = [];

  for (let i = 0; i < candidates.length; i += 1) {
    const candidate = candidates[i];
    const minutesUntilStart = (candidate.startMs - nowMs) / 60000;
    if (minutesUntilStart > 0 && minutesUntilStart <= reminderPrefs.leadMinutes) {
      if (dispatchScheduleReminder(candidate, nowMs)) {
        dispatched.push(candidate);
      }
    }
  }
  return dispatched;
}

function updateReminderSettingsUI(now = new Date()) {
  if (!scheduleReminderToggle || !reminderLeadOptions || !reminderNextText) return;

  scheduleReminderToggle.checked = reminderPrefs.enabled;
  reminderSettingsBody.classList.toggle('is-disabled', !reminderPrefs.enabled);

  reminderLeadOptions.querySelectorAll('[data-reminder-lead]').forEach((btn) => {
    const isActive = Number(btn.dataset.reminderLead) === reminderPrefs.leadMinutes;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
    btn.disabled = !reminderPrefs.enabled;
  });

  if (!reminderPrefs.enabled) {
    reminderNextText.textContent = 'Pengingat jadwal perkuliahan sedang nonaktif.';
  } else {
    const nowMs = now.getTime();
    const candidates = getUpcomingReminderCandidates(now, 8);
    const nextCandidate = candidates.find((c) => c.startMs > nowMs && !sentScheduleReminders[c.occurrenceKey]);
    if (nextCandidate) {
      const triggerDate = new Date(nextCandidate.triggerAtMs);
      const triggerTimeStr = `${String(triggerDate.getHours()).padStart(2, '0')}.${String(triggerDate.getMinutes()).padStart(2, '0')}`;
      const triggerDayStr = localDateString(triggerDate);
      const todayStr = localDateString(now);
      const tomorrowStr = localDateString(addDays(now, 1));
      const dayText = triggerDayStr === todayStr
        ? 'Hari ini'
        : triggerDayStr === tomorrowStr
          ? 'Besok'
          : scheduleDayFullNames[getIsoDayOfWeek(triggerDate) - 1];
      reminderNextText.textContent =
        `Pengingat berikutnya: ${nextCandidate.item.subject} · ${dayText}, ${triggerTimeStr} (${formatReminderLeadLabel(reminderPrefs.leadMinutes)} sebelum mulai)`;
    } else {
      reminderNextText.textContent = 'Belum ada jadwal perkuliahan aktif untuk diingatkan.';
    }
  }

  if (canUseNativeBrowserNotifications()) {
    const perm = window.Notification.permission;
    if (perm === 'granted') {
      reminderPermissionTitle.textContent = 'Notifikasi browser aktif';
      reminderPermissionDesc.textContent = 'Pengingat akan tampil di browser dan di dalam aplikasi.';
      requestBrowserNotifBtn.hidden = true;
    } else if (perm === 'denied') {
      reminderPermissionTitle.textContent = 'Notifikasi browser diblokir';
      reminderPermissionDesc.textContent = 'Izinkan di pengaturan browser jika ingin notifikasi sistem. Pengingat dalam aplikasi tetap aktif.';
      requestBrowserNotifBtn.hidden = true;
    } else {
      reminderPermissionTitle.textContent = 'Notifikasi browser';
      reminderPermissionDesc.textContent = 'Aktifkan agar pengingat tetap muncul saat tab berada di latar belakang.';
      requestBrowserNotifBtn.hidden = false;
    }
  } else {
    reminderPermissionTitle.textContent = 'Notifikasi dalam aplikasi aktif';
    reminderPermissionDesc.textContent = 'Pengingat muncul otomatis di dalam aplikasi saat halaman terbuka.';
    requestBrowserNotifBtn.hidden = true;
  }
}

function rescheduleClassReminders(now = new Date()) {
  if (scheduleReminderTimer) {
    window.clearTimeout(scheduleReminderTimer);
    scheduleReminderTimer = 0;
  }

  if (!reminderPrefs.enabled) {
    updateReminderSettingsUI(now);
    return null;
  }

  checkAndDispatchClassReminders(now);

  const nowMs = now.getTime();
  const candidates = getUpcomingReminderCandidates(now, 2);
  let nextTrigger = null;

  for (let i = 0; i < candidates.length; i += 1) {
    const candidate = candidates[i];
    if (sentScheduleReminders[candidate.occurrenceKey]) continue;
    if (candidate.triggerAtMs > nowMs) {
      nextTrigger = candidate;
      break;
    }
  }

  if (nextTrigger) {
    const delayMs = Math.min(Math.max(500, nextTrigger.triggerAtMs - nowMs), 6 * 60 * 60 * 1000);
    scheduleReminderTimer = window.setTimeout(() => {
      scheduleReminderTimer = 0;
      rescheduleClassReminders(new Date());
    }, delayMs);
  }

  updateReminderSettingsUI(now);
  return nextTrigger;
}

function bindScheduleReminderEvents() {
  if (scheduleReminderToggle) {
    scheduleReminderToggle.addEventListener('change', () => {
      reminderPrefs.enabled = scheduleReminderToggle.checked;
      saveScheduleReminderPrefs();
      rescheduleClassReminders();
      showToast(
        reminderPrefs.enabled
          ? `Pengingat kuliah aktif (${formatReminderLeadLabel(reminderPrefs.leadMinutes)} sebelum kelas).`
          : 'Pengingat kuliah dinonaktifkan.',
        'info'
      );
    });
  }

  if (reminderLeadOptions) {
    reminderLeadOptions.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-reminder-lead]');
      if (!btn || !reminderPrefs.enabled) return;
      const nextLead = Number(btn.dataset.reminderLead);
      if (!VALID_REMINDER_LEADS.includes(nextLead) || reminderPrefs.leadMinutes === nextLead) return;
      reminderPrefs.leadMinutes = nextLead;
      saveScheduleReminderPrefs();
      rescheduleClassReminders();
      showToast(`Pengingat diatur ${formatReminderLeadLabel(nextLead)} sebelum kuliah.`, 'success');
    });
  }

  if (requestBrowserNotifBtn) {
    requestBrowserNotifBtn.addEventListener('click', async () => {
      if (!canUseNativeBrowserNotifications()) return;
      try {
        const result = await window.Notification.requestPermission();
        updateReminderSettingsUI();
        if (result === 'granted') {
          showToast('Notifikasi browser diaktifkan.', 'success');
        } else {
          showToast('Pengingat tetap aktif di dalam aplikasi.', 'info');
        }
      } catch {
        updateReminderSettingsUI();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      rescheduleClassReminders(new Date());
    }
  });
}

function startScheduleReminderEngine() {
  scheduleReminderInitialized = true;
  rescheduleClassReminders(new Date());
  if (scheduleReminderInterval) window.clearInterval(scheduleReminderInterval);
  scheduleReminderInterval = window.setInterval(() => {
    rescheduleClassReminders(new Date());
  }, 30000);
}
