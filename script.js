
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
    title: "Presentation day",
    body: `Today was our presentation day. It was an opportunity to put into practice some of the work we had been developing in class and to share it with the group. Presenting in front of others also helped me become more aware of how I communicate as a performer and how I manage being observed.

I am beginning to understand that acting is not only about learning lines or performing a character, but also about being present, taking risks and trusting myself in front of an audience.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-22": {
    title: "Working with a Secret",
    body: `Today we received a new script called The Secret. We will be working in pairs, and Jamie and I will be working together. One of the characters has a secret, which creates an interesting starting point for exploring the relationship between two people.

I started thinking about how having a secret can affect the way someone behaves, speaks and responds to another person. Even when a character is not saying exactly what they mean, there can be something happening underneath the words.

I am looking forward to exploring the different layers of the scene and discovering how to communicate something without necessarily saying it directly.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-23": {
    title: "Movement and Working with a chair",
    body: `Today we worked with a chair in the dance studio, exploring eye contact, quality of movement, tempo and dynamics.

The exercise encouraged me to pay attention to my body, my intentions and the way I move through space. I noticed that everyone approached the exercise differently. Even without knowing the story behind another person's movements, I could still feel a connection and understand something through their physical expression.

I really enjoyed this session because I felt completely present in the movement and in the moment. I wasn't overthinking what I was doing. It reminded me that communication on stage does not always need words. Our bodies can tell stories, express emotions and create connections with others.
In this class, we explored movement using a chair, focusing on eye contact, the quality of movement, tempo and dynamics. We were encouraged to connect our intentions with our bodies and allow movement to communicate something.

I really enjoyed this exercise because I felt fully present in the movement and in the moment. I noticed that everyone has their own creativity and intention, and even without knowing the story behind someone's movement, it was possible to feel a connection with them.

It made me realise that communication on stage does not always need words. The body can express emotions, intentions and relationships in a very powerful way. I would like to continue exploring how small changes in movement can communicate different feelings.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-28": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 28 September 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-29": {
    title: "Subtext and Rehearsal",
    body: `Before class, we spent some time learning our lines together. During the lesson, we continued working on The Secret, focusing on subtext and exploring what might be happening underneath the dialogue.

One thing I found interesting was the difference between what a character says and what they actually mean. The words are only one part of the scene. The intention behind them can completely change their meaning.

We experimented with this by trying to understand the thoughts and feelings behind each line rather than simply concentrating on remembering the dialogue.

I realised that learning the lines is only the starting point. I need to understand why my character says something, what they want from the other person and what they are trying to achieve in each moment.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-09-30": {
    title: "Movement and Connection",
    body: `Today we explored movement, concentration and our relationship with the space and the people around us.

We started with a gradual warm-up, including marching and adapting our movements as other people moved around us. We also worked on eye contact and allowing ourselves to respond naturally to one another.

We explored the idea of a kinaesthetic response, which is the body's immediate physical reaction to an external stimulus before we consciously decide how to respond.

We also looked at gesture, expression, architecture and spatial relationships. I began to understand how the space itself can influence our physical behaviour and how our bodies can respond to the environment.

In relation to The Secret, we experimented with performing the script using only facial expressions and body language, without the dialogue. This was interesting because it forced me to think about how much can be communicated physically.

We also explored different situations and environments for the scene, imagining how the conversation might change if it happened somewhere unexpected, such as on a bus or while getting into a car.

Another exercise involved identifying five different intentions within the lines. This helped me understand that one line can have several possible intentions depending on what the character wants at that particular moment.

I learned that the energy of a scene can change several times. Recognising where these changes happen helps create a more dynamic and believable performance.
We started with a physical warm-up, including marching and moving around the space while adapting to the people around us. The exercises gradually developed our concentration and awareness of the group.

We also worked with eye contact and explored how a connection can develop simply by looking at another person. This helped me become more aware of the people around me and how my body responds to them.

One of the concepts we explored was the kinesthetic response, which is the body's spontaneous physical reaction to an external stimulus before we consciously plan our response.

I found this particularly interesting because it showed me how much of acting can happen instinctively. Rather than planning every movement, I want to become more comfortable trusting my natural physical responses and reacting honestly to what is happening around me.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-10-05": {
    title: "Stepping onto the stage. Presence, Physicality and Spontaneity. Presence, Physicality and Trusting Myself",
    body: `Today we had a two-hour acting class with Blanka, focusing on presence and being fully in the moment.

We started with different exercises, including a bomb and shield exercise, where one person became the bomb and the other became the shield. We also explored making ourselves as physically big as possible, using lateral movement and our relationship with space.

Another exercise involved going behind a curtain and introducing ourselves by saying, "Hello, my name is..." This simple exercise made me think about how we present ourselves and how much our presence can communicate before we even begin speaking.

We also discussed ideas from The Acrobat of the Heart by Steven Wangh and explored the relationship between awareness and spontaneity.

One idea that stayed with me was the balance between being aware that we are performing and genuinely giving our attention to our scene partner. As actors, we need to be aware of our bodies, voices and the audience, but at the same time, we cannot become trapped in our own heads.

Blanka made an interesting point about trusting ourselves and not feeling the need to add something extra to make a moment interesting. Sometimes simply standing, looking at someone and being present is enough.

I found this particularly useful because I can sometimes overthink what I am doing. I learned that I don't always need to demonstrate an emotion or force a reaction. I can allow things to happen naturally.

I want to continue developing this ability to trust myself, stay present and give my attention to the other person rather than constantly judging my own performance.
We were asked to walk from behind the curtains onto the stage and introduce ourselves by saying, “Hi, my name is Bianca.”

It felt a little strange and unnatural at first. As I walked back behind the curtains, I remember quietly laughing to myself because the whole experience felt slightly awkward. I wasn't particularly nervous, but I was aware of feeling a little self-conscious.

At the same time, I enjoyed being there. It reminded me that not every experience has to feel comfortable or natural straight away. Sometimes, the important thing is simply to show up, step forward and allow yourself to experience the discomfort.

A small exercise, but a good reminder that confidence also comes from doing things that initially feel unfamiliar.
We explored several physical exercises, including the bomb and shield exercise, making ourselves as big as possible using lateral movement, and introducing ourselves from behind a curtain.

We also discussed ideas from The Acrobat of the Heart by Steve Wangh and worked on understanding the relationship between awareness and spontaneity in acting.

One of the most interesting discussions was about the paradox of acting: being aware of ourselves as performers while still giving our full attention to our scene partner. We need to understand our bodies, voices and the space, but at the same time avoid becoming trapped in our own thoughts.

Blanka's feedback made me think about how important it is to trust myself. Sometimes I feel that I need to do something extra to make a performance interesting, when simply being present and allowing myself to connect with the other person can be enough.

I learned that physicality can also help take me out of my head. By focusing on something physical, such as how I move or how my feet connect with the floor, I can become more present and less self-conscious.

This class reminded me that acting is not always about doing more. Sometimes it is about allowing myself to be, observe and respond honestly.`,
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
    title: "Character Research: Facts and Questions. Research and Given Circumstances",
    body: `Today we worked on understanding the facts and circumstances of our characters and the world of the scene.

We focused on separating what is actually given in the script from what we imagine or assume about the characters. We discussed the importance of identifying the relationships, the location, the characters' histories and the circumstances surrounding the scene.

For our scene, we established that Serena and Chess met in prison. Serena has been released, while Chess is still in prison. Serena has children whom she visits twice a week, and Chess has a daughter called Kayla.

We also started developing questions about the characters. Why did they go to prison? How long were they there together? What was their relationship like while sharing a cell? Were there other people in the cell? What happened between them, and how has their relationship changed since Serena was released?

I found this exercise useful because it encouraged me to look beyond the dialogue. I realised that I need to build a life for my character that exists outside the actual scene.

I also learned the importance of distinguishing between facts and imagination. The script gives me certain information, but there are other details I need to explore through research and my own creative choices.

My next step is to develop a more detailed understanding of my character's past, relationships and experiences so that I can bring more depth and truth to the performance.`,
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
    title: "Developing My Acting Portfolio",
    body: `Today we discussed three important areas of work that we need to develop alongside the acting course:

Writing regular reflections about our classes and learning experiences.

Researching the article and other relevant material.

Researching the play we are working on, including watching performances and interviews with the writer.

We also discussed how to organise our reflections on GitHub, using a calendar where each date links to the corresponding entry.

This made me think about the importance of documenting my development as an actor. Keeping a record of classes, exercises, discoveries and challenges will help me recognise my progress over time.

I want my portfolio to be more than a collection of class notes. I want it to show how I think, what I am learning and how I am developing my own approach to acting.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-04": {
    title: "ADD YOUR TITLE",
    body: `Write your notes for 4 November 2026 here.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-09": {
    title: "Walking in Space and Emotional Awareness",
    body: `Today we worked on walking through the space and becoming more aware of how we were feeling.

The exercise encouraged me to pay attention to my internal state rather than simply concentrating on the physical action of walking.

I found it interesting to notice how my feelings could influence my pace, posture, energy and relationship with the space.

We also revisited some of the work we had previously done with characters. It reminded me that creating a character involves more than deciding how they speak or move. It also involves understanding their emotional state and allowing that to influence their physical behaviour.

I want to become more comfortable observing my own reactions and using that awareness as part of my acting process.`,
    tags: ["ACTING", "REFLECTION"]
  },

  "2026-11-10": {
    title: "Rehearsals and Understanding Comedy",
    body: `Today we had work involving Sarah and the rehearsal of Stevie and the Animals.

We also explored material and workshops connected to Peta Lily and Jon Wright, particularly the question of why something is funny.

I found this an interesting area to explore because comedy is not always about deliberately trying to make people laugh. It depends on timing, reactions, circumstances and the relationships between characters.

I want to understand how comedy works from an actor's perspective, particularly how to approach a funny moment naturally rather than forcing it.`,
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
    title: "Rehearsal: Stevie and the Animals",
    body: `Today we continued rehearsing Stevie and the Animals with Sarah.

The rehearsal gave me an opportunity to spend more time exploring the material and becoming familiar with the scene. I am beginning to appreciate how important repetition and consistency are during the rehearsal process.

Each rehearsal is an opportunity to discover something new, make adjustments and become more connected to the material.

I want to keep developing my ability to listen, respond and remain flexible rather than deciding too early exactly how a moment should be played.`,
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
    title: "Personal Warm-up and Preparation",
    body: `Today I focused on developing my own warm-up routine as an actor.

My warm-up included:

Meditation.

Mobility exercises.

Dance and physical movement.

Invisible object exercises.

Vocal warm-ups.

Tongue twisters.

Work on Who Killed King John?

I enjoyed thinking about the different elements involved in preparing myself for acting. Physical preparation, vocal work and mental focus all contribute to how ready I feel before entering a scene.

Meditation helps me settle my thoughts, while mobility and dance allow me to connect with my body. Invisible object exercises encourage imagination and concentration, and vocal exercises help me become more aware of my voice and articulation.

I realised that warming up should not be something I do just before a class or performance. It is a practice I can develop independently and make part of my regular routine.

My goal is to build a consistent warm-up that prepares me physically, mentally and vocally, allowing me to feel more confident and present when working on a character.`,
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
