
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// MOBILE NAVIGATION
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
      toggle.setAttribute('aria-label', 'Open navigation');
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
// Edit every date individually.
// Change its title, body and tags.
// Date format: YYYY-MM-DD.

const diaryEntries = {

  "2026-09-07": {
    title: "DAY 1",
    body: `Write your notes for 7 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-08": {
    title: "test",
    body: `Write your notes for 8 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-09": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 9 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-14": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 14 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-15": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 15 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-16": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 16 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-21": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 21 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-22": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 22 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-23": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 23 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-28": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 28 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-29": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 29 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-30": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 30 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-05": {
    title: "Stepping onto the stage",
    body: `We were asked to walk from behind the curtains onto the stage and introduce ourselves by saying, “Hi, my name is Bianca.”

It felt a little strange and unnatural at first. As I walked back behind the curtains, I remember quietly laughing to myself because the whole experience felt slightly awkward. I wasn't particularly nervous, but I was aware of feeling a little self-conscious.

At the same time, I enjoyed being there. It reminded me that not every experience has to feel comfortable or natural straight away. Sometimes, the important thing is simply to show up, step forward and allow yourself to experience the discomfort.

A small exercise, but a good reminder that confidence also comes from doing things that initially feel unfamiliar.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-06": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 6 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-07": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 7 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-12": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 12 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-13": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 13 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-14": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 14 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-19": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 19 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-20": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 20 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-21": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 21 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-26": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 26 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-27": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 27 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-28": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 28 October 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-02": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 2 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-03": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 3 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-04": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 4 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-09": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 9 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-10": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 10 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-11": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 11 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-16": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 16 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-17": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 17 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-18": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 18 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-23": {
    title: "Hopelessly Devoted: Scene Practice",
    body: `We worked on our dialogue, Hopelessly Devoted, in the meeting room at the office.

Working in a Different Environment

One thing I particularly enjoyed was rehearsing in a different environment. The meeting room was quite small and enclosed, which created an interesting atmosphere. It almost felt like being inside a prison cell.

I noticed how much the physical environment influenced the way I experienced the scene. Because the room was so confined, I found it easier to imagine myself in a real situation rather than simply rehearsing in a classroom.

It made me realise how important the surroundings can be in creating a believable performance. Sometimes, a change of space can help you connect with a scene in a completely different way.

Personal Reflection

I enjoyed this experience because it allowed me to respond more naturally to the environment around me. I would like to continue exploring how different spaces, atmospheres and physical surroundings can influence my character and the choices I make as an actor.`,
    tags: ["SCENE STUDY", "REHEARSAL"]
  },

  "2026-11-24": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 24 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-25": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 25 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-30": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 30 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-12-01": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 1 December 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-12-02": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 2 December 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-12-07": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 7 December 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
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
  },

  "2026-12-09": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 9 December 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-12-14": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 14 December 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-12-15": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 15 December 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  }

};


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

    // Count every date that has been individually written above.
    const monthEntries = Object.keys(diaryEntries).filter(date =>
      date.startsWith(monthPrefix)
    );

    if (monthLabel) {
      monthLabel.textContent = calendarMonth.toLocaleDateString('en-GB', {
        month: 'long',
        year: 'numeric'
      });
    }

    if (countLabel) {
      countLabel.textContent = `${monthEntries.length} ${monthEntries.length === 1 ? 'ENTRY' : 'ENTRIES'}`;
    }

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

      button.setAttribute(
        'aria-label',
        hasEntry
          ? `${day}, ${monthLabel ? monthLabel.textContent : ''}: ${diaryEntries[dateKey].title}`
          : `${day}, ${monthLabel ? monthLabel.textContent : ''}`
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

    if (entryDate) {
      entryDate.textContent = date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).toUpperCase();
    }

    if (entryTitle) entryTitle.textContent = entry.title;
    if (entryBody) entryBody.textContent = entry.body;

    if (entryTags) {
      entryTags.innerHTML = '';

      (entry.tags || ['ACTING']).forEach(tag => {
        const chip = document.createElement('span');
        chip.textContent = tag;
        entryTags.appendChild(chip);
      });
    }

    renderCalendar();
  }

  if (prevButton) {
    prevButton.addEventListener('click', () => {
      calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
      selectedDate = null;
      renderCalendar();
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', () => {
      calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
      selectedDate = null;
      renderCalendar();
    });
  }

  renderCalendar();
}
