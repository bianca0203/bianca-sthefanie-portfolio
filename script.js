
// MOBILE NAVIGATION
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    toggle.textContent = open ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    });
  });
}

// FOOTER YEAR
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ACTING DIARY
// Draft dates: every Monday, Tuesday and Wednesday
// from 7 September to 15 December 2026.
//
// These are placeholders only. Edit the entries below
// with your real classes, rehearsals and reflections.

const diaryEntries = {};

// Automatically create the 44 draft dates.
const startDate = new Date(2026, 8, 7);
const endDate = new Date(2026, 11, 15);

for (
  let date = new Date(startDate);
  date <= endDate;
  date.setDate(date.getDate() + 1)
) {
  if ([1, 2, 3].includes(date.getDay())) {
    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-');

    diaryEntries[dateKey] = {
      title: "ADD YOUR TITLE",
      body: "DRAFT — Add what you worked on during this class or rehearsal. Include exercises, scene work, feedback, observations and personal reflections.",
      tags: ["DRAFT", "ACTING"]
    };
  }
}


// YOUR EXISTING REAL ENTRIES
// Replace the draft for a date by adding its details here.
// Keep the date format YYYY-MM-DD.

Object.assign(diaryEntries, {

  "2026-11-23": {
    title: "New Scenario for Scene",
    body: `Practising in the meeting room in the office.`,
    tags: ["SCENE STUDY", "REHEARSAL"]
  },

  "2026-12-08": {
    title: "Movement, Urgency and Intimacy",
    body: `FIRST CLASS — STEVE'S DREAM SCENE

We rehearsed Steve's dream scene, in which I played the mother. We worked on the physical movements within the scene. I also observed Sarah directing, paying attention to how she used movement to shape the performance.

After watching the scene, Blanca gave me feedback. She suggested that I could communicate a stronger sense of urgency towards the end. I took this on board and practised that moment again, exploring how to make the urgency more present and believable.

SECOND CLASS — DIALOGUE WITH EKATERINA

Ekaterina and I continued rehearsing the dialogue we have been developing together.

I noticed a few details I could improve, particularly some parts of the dialogue that I still need to become more familiar with.

One moment I wanted to explore further was when Ekaterina's character says, "Here is my face." I could make more use of the physical action by holding her face, making the movement intentional and creating a stronger sense of intimacy and connection between the characters.

We continued rehearsing and developing the scene.

THEATRE — LEVEL 2 PERFORMANCE

After rehearsals, we watched a performance by the Level 2 students in the college theatre. It was an opportunity to observe other performers and experience their work from the audience's perspective.

PERSONAL REFLECTION

Today's classes reminded me that acting is not only about remembering lines. It is also about understanding intention, using physical movement, responding to another actor and making specific moments feel truthful.

I want to keep working on the smaller details, because sometimes they make the biggest difference to a scene.`,
    tags: ["SCENE STUDY", "MOVEMENT", "DIALOGUE", "REFLECTION"]
  }

});


// CALENDAR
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

  if (
    monthLabel && countLabel && entryDate &&
    entryTitle && entryBody && entryTags &&
    prevButton && nextButton
  ) {
    const today = new Date();
    let calendarMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );

    let selectedDate = null;

    const weekdays = [
      'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'
    ];

    function renderCalendar() {
      const year = calendarMonth.getFullYear();
      const month = calendarMonth.getMonth();

      const firstDay =
        (new Date(year, month, 1).getDay() + 6) % 7;

      const daysInMonth =
        new Date(year, month + 1, 0).getDate();

      const monthPrefix =
        `${year}-${String(month + 1).padStart(2, '0')}-`;

      const monthEntries = Object.keys(diaryEntries)
        .filter(date => date.startsWith(monthPrefix));

      monthLabel.textContent =
        calendarMonth.toLocaleDateString('en-GB', {
          month: 'long',
          year: 'numeric'
        });

      countLabel.textContent =
        `${monthEntries.length} ${
          monthEntries.length === 1 ? 'ENTRY' : 'ENTRIES'
        }`;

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
        const dateKey =
          `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        const hasEntry = Boolean(diaryEntries[dateKey]);

        const button = document.createElement('button');
        button.type = 'button';

        button.className =
          `calendar-day${hasEntry ? ' has-entry' : ''}${
            selectedDate === dateKey ? ' selected' : ''
          }`;

        button.textContent = day;
        button.disabled = !hasEntry;

        button.setAttribute(
          'aria-label',
          hasEntry
            ? `${day}, ${monthLabel.textContent}: ${diaryEntries[dateKey].title}`
            : `${day}, ${monthLabel.textContent}`
        );

        if (hasEntry) {
          button.addEventListener('click', () => showEntry(dateKey));
        }

        calendarGrid.appendChild(button);
      }
    }

    function showEntry(dateKey) {
      const entry = diaryEntries[dateKey];
      if (!entry) return;

      selectedDate = dateKey;

      const date = new Date(`${dateKey}T12:00:00`);

      entryDate.textContent =
        date.toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).toUpperCase();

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
      calendarMonth = new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() - 1,
        1
      );

      selectedDate = null;
      renderCalendar();
    });

    nextButton.addEventListener('click', () => {
      calendarMonth = new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() + 1,
        1
      );

      selectedDate = null;
      renderCalendar();
    });

    renderCalendar();
  }
}
