const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();


// ACTING DIARY: add your real lesson records in the diaryEntries object below.
// Date format: YYYY-MM-DD. Example structure (keep commented until you have a real entry):
// "2026-12-08": { title: "Working with intention", body: "Your reflection...", tags: ["ACTING", "SCENE STUDY"] }
const diaryEntries = {
  // Add real lesson entries here.
};

const calendarGrid = document.getElementById('calendar-grid');
if (calendarGrid) {
  const monthLabel = document.getElementById('calendar-month');
  const countLabel = document.getElementById('calendar-count');
  const entryDate = document.getElementById('entry-date');
  const entryTitle = document.getElementById('entry-title');
  const entryBody = document.getElementById('entry-body');
  const entryTags = document.getElementById('entry-tags');
  const prevButton = document.getElementById('prev-month');
  const nextButton = document.getElementById('next-month');
  const today = new Date();
  let calendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedDate = null;
  const weekdays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  function renderCalendar() {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
    const monthEntries = Object.keys(diaryEntries).filter(date => date.startsWith(monthPrefix));
    monthLabel.textContent = calendarMonth.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    countLabel.textContent = `${monthEntries.length} ${monthEntries.length === 1 ? 'ENTRY' : 'ENTRIES'}`;
    calendarGrid.innerHTML = '';
    weekdays.forEach(day => {
      const label = document.createElement('div');
      label.className = 'calendar-weekday';
      label.textContent = day;
      calendarGrid.appendChild(label);
    });
    for (let i = 0; i < firstDay; i++) {
      const blank = document.createElement('div');
      blank.className = 'calendar-day empty';
      blank.setAttribute('aria-hidden', 'true');
      calendarGrid.appendChild(blank);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const hasEntry = Boolean(diaryEntries[dateKey]);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `calendar-day${hasEntry ? ' has-entry' : ''}${selectedDate === dateKey ? ' selected' : ''}`;
      button.textContent = day;
      button.disabled = !hasEntry;
      button.setAttribute('aria-label', hasEntry ? `${day}, ${monthLabel.textContent}: ${diaryEntries[dateKey].title}` : `${day}, ${monthLabel.textContent}`);
      if (hasEntry) button.addEventListener('click', () => showEntry(dateKey));
      calendarGrid.appendChild(button);
    }
  }

  function showEntry(dateKey) {
    const entry = diaryEntries[dateKey];
    if (!entry) return;
    selectedDate = dateKey;
    const date = new Date(`${dateKey}T12:00:00`);
    entryDate.textContent = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();
    entryTitle.textContent = entry.title;
    entryBody.textContent = entry.body;
    entryTags.innerHTML = '';
    (entry.tags || ['ACTING']).forEach(tag => {
      const chip = document.createElement('span');
      chip.textContent = tag;
      entryTags.appendChild(chip);
    });
    renderCalendar();
  }

  prevButton.addEventListener('click', () => {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
    selectedDate = null;
    renderCalendar();
  });
  nextButton.addEventListener('click', () => {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
    selectedDate = null;
    renderCalendar();
  });
  renderCalendar();
}
