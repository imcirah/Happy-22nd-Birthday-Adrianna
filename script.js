
/*
  ADRIANNA — THE 22ND SCENARIO
  Main website controller

  CUSTOMISE:
  1. Change the chapter text below.
  2. Add your photos to assets/photos/.
  3. Add your videos to assets/videos/.
  4. Replace the birthday letter.
*/

const chapters = [
  {
    category: "SCENARIO INITIALIZATION",
    kicker: "01 / AN UNEXPECTED SUMMONING",
    title: "The universe has chosen.",
    description: `
      Somewhere in the vastness of the universe, a very
      specific individual has been selected for a special
      scenario.

      Unfortunately, the selected individual has absolutely
      no idea what is happening. Unusual ;)
    `,
    message: `SPECIAL SCENARIO DETECTED.

PARTICIPANT: ADRIANNA
CURRENT AGE: 22
MISSION: SAMBUT EXISTENCE U
DIFFICULTY: UNKNOWN

SYSTEM REMINDER:
YOU CANNOT SKIP YO BDAY.`
  },

  {
    category: "CHARACTER DATABASE",
    kicker: "02 / SUBJECT IDENTIFICATION",
    title: "The protagonist herself.",
    description: `
      After conducting extensive research, the system has
      successfully compiled a character profile.

      Some information is questionable, some is unfortunately... accurate.
    `,
    message: `CHARACTER PROFILE LOADED.

NAME: ADRIANNA
AGE: 22
ROLE: MAIN CHARACTER
RARITY: ULTRA RARE
PERSONALITY: UNDER INVESTIGATION (TOO MANY)
SPECIAL ABILITY: ALWAYS JUMPA COOL STUFF, MERCHS, AND EVERYTHING (EVEN WHEN SHE'S BROKE)
PASSIVE SKILL: BEING NICHE

THREAT LEVEL: MEDIUM (JALAN SAMPAI PATAH KAKI JUST TO AVOID RM8 FOR GRAB)`,
    extra: "profile"
  },

  {
    category: "MEMORY ARCHIVE",
    kicker: "03 / CLASSIFIED RECORDS",
    title: "Moments we share.",
    description: `
      The system has recovered several records documenting
      the existence of two individuals.

      Previously, these individuals were responsible for
      considerable amounts of chaos.

      Their current geographical distance has not
      successfully eliminated the possibility of future
      nonsense.
    `,
    message: `MEMORY DATABASE: UNLOCKED.

RECORDS RECOVERED: MULTIPLE
SUBJECTS IDENTIFIED: 02 OR MORE (INCLUDING YOU)
CURRENT DISTANCE: UNFORTUNATELY FAR (DEADASS)
CHAOS POTENTIAL: STILL HIGH (ONLY WHILE DISTANCE IS REDUCED)

WARNING:
SOME MEMORIES MAY CAUSE UNCONTROLLABLE GOOSEBUMPS.`,
    extra: "gallery"
  },

  {
    category: "FICTIONAL TERRITORIES",
    kicker: "04 / ALTERNATE UNIVERSES",
    title: "Reality is meh.",
    description: `
      The subject has demonstrated an extraordinary
      interest in fictional universes.

      The system has identified several territories
      frequently visited by the subject.

      Please do not attempt to compete with fictional
      characters. They have an unfair advantage (lagi-lagi dokja).
    `,
    message: `KNOWN FICTIONAL TERRITORIES:

01. OMNISCIENT READER'S VIEWPOINT
02. GOT DROPPED INTO A GHOST STORY, STILL GOTTA WORK
03. YOU AND I ARE POLAR OPPOSITES
04. FIREFLY WEDDING
05. THE RAMPARTS OF ICE
MORE TO BE DISCOVERED.

FICTIONAL ATTACHMENT LEVEL: CRITICAL
REALITY CHECK: REQUIRED`,
    extra: "interests"
  },

  {
    category: "SURVIVAL REPORT",
    kicker: "05 / EMERGENCY MAINTENANCE",
    title: "Please feed the protagonist.",
    description: `
      The system has reviewed the participant's survival
      habits and has identified several concerning patterns.

      Apparently, food is sometimes treated as an optional
      side quest.

      This behaviour has been officially rejected.
    `,
    message: `EMERGENCY MAINTENANCE REPORT

KNOWN FOOD PREFERENCES:
- NASI KANDAR
- INSTANT NOODLES
- AYAM GEPUK 

SYSTEM WARNING:
HUNGER DETECTED.
HEADACHE DETECTED.
TUMMYACHE DETECTED.
PLEASE CONSUME AN ACTUAL MEAL.

YOU CANNOT RESURRECT.
STOP RUNNING ON 2% BATTERY.`,
    extra: "survival"
  },

  {
    category: "FINAL CHAPTER",
    kicker: "06 / A PERSONAL RECORD",
    title: "A little something for you.",
    description: `
      The system has completed its investigation.

      However, one final record remains unopened.

      This particular message does not belong to the
      constellation system. It comes from someone who
      has been part of your story for a while... around 6 years.
    `,
    message: `FINAL RECORD DETECTED.

SENDER: IMCIRAH
RECIPIENT: ADRIANNA
ACCESS: GRANTED

PLEASE READ THE FOLLOWING MESSAGE
AT YOUR OWN PACE.`,
    extra: "letter"
  }
];


/* ======================================
   PERSONAL CUSTOMISATION
====================================== */

// Change this to your preferred signature.
const birthdayLetter = `
Dear Adrianna Shafieka,

Its our 6 years anniversary of friendship and i nak cakap thank you for being my friend :(
Thank you selalu ajak aku hangout walaupun aku susah nak cari free time. 
Thank you selalu ada dengan aku walaupun aku noob gila takde interest and selalu reply ass gila in every discussion we have.
I hope you know that i appreciate u and our friendship a lot. 
I hope kita boleh continue to be friends for many more years to come & continue to have fun and make memories together.
Disebabkan kau, aku sekarang enjoy sangat jalan jauh jauh and avoid RM8 for grab AHAHAHAH im trying out press on nails jugak sebab u look pretty wearing it.
I hope we can continue to have fun together and cari more cute stuff tgt. 
Last time kita keluar is the only time i found niche necklace,, i guess aku kena cari yang cantik and niche time ada kau je weh ;)

I hope your new chapter brings you happiness,
better health, exciting adventures and all the
little things that make life worth living (eg: pull more cool cards tgt w bat).

Happy 22nd birthday.

With love,
[Imcirah]
`;


/*
  Add your photos and videos here.

  Example photo:
  {
    type: "image",
    src: "assets/photos/photo-01.jpg",
    caption: "A very normal day. Definitely."
  }

  Example video:
  {
    type: "video",
    src: "assets/videos/video-01.mp4",
    caption: "Evidence of our behaviour."
  }

  You can add as many items as you want.
*/

const memories = [
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-57-29.jpg",
    caption: "The beginning of a questionable memory."
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-39-09.jpg",
    caption: "First ever hangout after SPM!"
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-57-32.jpg",
    caption: "Hangout time STPM!"
  },
  {
    type: "video",
    src: "assets/videos/IMG_9223.MOV",
    caption: "Adrianna jual air."
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-57-36.jpg",
    caption: "First ever polaroid!"
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-38-38.jpg",
    caption: "First ever photobooth!"
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-57-39.jpg",
    caption: "First ever photostrip!"
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-36-50.jpg",
    caption: "Adrianna menabung (rare sighting)."
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-37-37.jpg",
    caption: "Lawak."
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-38-08.jpg",
    caption: "Adrianna sebelah Braun"
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-35-22.jpg",
    caption: "Birthday hangout!"
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-36-24.jpg",
    caption: "First hangout after a while. (I think)"
  },
  {
    type: "image",
    src: "assets/photos/photo_2026-12-14_18-57-42.jpg",
    caption: "Adrianna & Dokja"
  }
];


/* ======================================
   ELEMENTS
====================================== */

const introScreen = document.getElementById("intro");
const storyScreen = document.getElementById("story");
const endingScreen = document.getElementById("ending");

const startButton = document.getElementById("startButton");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");
const homeButton = document.getElementById("homeButton");

const chapterNumber = document.getElementById("chapterNumber");
const chapterCategory = document.getElementById("chapterCategory");
const chapterCounter = document.getElementById("chapterCounter");
const chapterKicker = document.getElementById("chapterKicker");
const chapterTitle = document.getElementById("chapterTitle");
const chapterDescription = document.getElementById("chapterDescription");
const systemMessage = document.getElementById("systemMessage");
const progressTrack = document.getElementById("progressTrack");
const extraContent = document.getElementById("extraContent");
const toast = document.getElementById("toast");

let currentChapter = 0;


/* ======================================
   SCREEN MANAGEMENT
====================================== */

function showScreen(screen) {
  [introScreen, storyScreen, endingScreen].forEach(item => {
    item.classList.remove("active");
  });

  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startStory() {
  currentChapter = 0;
  showScreen(storyScreen);
  renderChapter();
}

function restartStory() {
  currentChapter = 0;
  showScreen(introScreen);
}

function goHome() {
  showScreen(introScreen);
}


/* ======================================
   CHAPTER NAVIGATION
====================================== */

function renderProgress() {
  progressTrack.innerHTML = "";

  chapters.forEach((chapter, index) => {
    const segment = document.createElement("span");
    segment.className = "progress-segment";

    if (index <= currentChapter) {
      segment.classList.add("done");
    }

    progressTrack.appendChild(segment);
  });
}

function renderChapter() {
  const chapter = chapters[currentChapter];

  chapterNumber.textContent =
    `SCENARIO ${String(currentChapter + 1).padStart(2, "0")} / 06`;

  chapterCategory.textContent = chapter.category;

  chapterCounter.textContent =
    `${String(currentChapter + 1).padStart(2, "0")} — 06`;

  chapterKicker.textContent = chapter.kicker;
  chapterTitle.textContent = chapter.title;
  chapterDescription.textContent = chapter.description;
  systemMessage.textContent = chapter.message;

  previousButton.disabled = currentChapter === 0;

  nextButton.innerHTML =
    currentChapter === chapters.length - 1
      ? `OPEN FINAL ENDING <span>→</span>`
      : `CONTINUE <span>→</span>`;

  renderProgress();
  renderExtraContent(chapter.extra);

  // Replay the chapter entrance animation.
  const content = document.getElementById("chapterContent");
  content.style.animation = "none";
  void content.offsetWidth;
  content.style.animation = "";
}

function moveChapter(direction) {
  const nextIndex = currentChapter + direction;

  if (nextIndex < 0) return;

  if (nextIndex >= chapters.length) {
    showScreen(endingScreen);
    showToast("SCENARIO COMPLETED. WELL DONE, ADRIANNA.");
    return;
  }

  currentChapter = nextIndex;
  renderChapter();
  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ======================================
   EXTRA CHAPTER CONTENT
====================================== */

function renderExtraContent(type) {
  extraContent.innerHTML = "";

  if (type === "profile") {
    renderProfile();
  }

  if (type === "gallery") {
    renderGallery();
  }

  if (type === "interests") {
    renderInterests();
  }

  if (type === "survival") {
    renderSurvival();
  }

  if (type === "letter") {
    renderLetter();
  }
}


function renderProfile() {
  extraContent.innerHTML = `
    <div class="profile-grid">
      <div class="profile-item">
        <span>IDENTITY</span>
        <strong>Adrianna</strong>
      </div>

      <div class="profile-item">
        <span>AGE</span>
        <strong>22 years old</strong>
      </div>

      <div class="profile-item">
        <span>CHARACTER CLASS</span>
        <strong>Main character (tapi kalau masuk manhwa maybe ada 
        potential jadi sidekick)</strong>
      </div>

      <div class="profile-item">
        <span>RARITY</span>
        <strong>49 out of 51</strong>
      </div>

      <div class="profile-item">
        <span>KNOWN WEAKNESS</span>
        <strong>An empty stomach</strong>
      </div>

      <div class="profile-item">
        <span>UNIQUE ABILITY</span>
        <strong>Unlimited money (always on the lookout 
        for a good deal)</strong>
      </div>
    </div>
  `;
}


function renderGallery() {
  const gallery = document.createElement("div");

  const heading = document.createElement("div");
  heading.className = "memory-heading";
  heading.textContent = "THE ARCHIVES / RECOVERED MEMORIES";

  const grid = document.createElement("div");
  grid.className = "memory-grid";

  memories.forEach((memory, index) => {
    const card = document.createElement("div");
    card.className = "memory-card";

    const placeholder = document.createElement("div");
    placeholder.className = "memory-placeholder";
    placeholder.innerHTML = `
      <span>✧ ARCHIVE ${String(index + 1).padStart(2, "0")}</span>
      <small>Memory loading...</small>
    `;

    if (memory.type === "video") {
      const video = document.createElement("video");
      video.src = memory.src;
      video.controls = true;
      video.preload = "metadata";
      video.addEventListener("loadedmetadata", () => {
        placeholder.style.display = "none";
      });
      video.addEventListener("error", () => {
        video.style.display = "none";
        placeholder.style.display = "flex";
      });

      card.appendChild(video);
      card.appendChild(placeholder);
    } else {
      const image = document.createElement("img");
      image.src = memory.src;
      image.alt = memory.caption;
      image.loading = "lazy";

      image.addEventListener("error", () => {
        image.style.display = "none";
        placeholder.style.display = "flex";
      });

      image.addEventListener("load", () => {
        placeholder.style.display = "none";
      });

      card.appendChild(image);
      card.appendChild(placeholder);
    }

    const caption = document.createElement("div");
    caption.className = "memory-caption";
    caption.textContent = memory.caption;

    card.appendChild(caption);
    grid.appendChild(card);
  });

  gallery.appendChild(heading);
  gallery.appendChild(grid);
  extraContent.appendChild(gallery);
}


function renderInterests() {
  const interests = [
    {
      number: "01",
      title: "ORV",
      description: "Omniscient Reader's Viewpoint. Teringin nak tengok how you'd think and act."
    },
    {
      number: "02",
      title: "GSGW",
      description: "A fictional universe that apparently refuses to leave her alone (yk you can call me kalau you takut nak baca)."
    },
    {
      number: "03",
      title: "Manga & Manhwa",
      description: "One more chapter. And then another. And another... pastu buat kerja."
    },
    {
      number: "04",
      title: "Romance Anime",
      description: "No comment. I feel you, twin."
    },
  ];

  const grid = document.createElement("div");
  grid.className = "interest-list";

  interests.forEach(item => {
    const card = document.createElement("div");
    card.className = "interest";

    card.innerHTML = `
      <span class="interest-number">${item.number} / ARCHIVE</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    `;

    grid.appendChild(card);
  });

  extraContent.appendChild(grid);
}


function renderSurvival() {
  const card = document.createElement("div");
  card.className = "profile-grid";

  const items = [
    ["PRIMARY FUEL", "Nasi kandar"],
    ["BACKUP FUEL", "Instant noodles"],
    ["SYSTEM ERROR", "Skipping meals"],
    ["RECOMMENDED FIX", "Please eat properly. Or not, but jangan botak."],
  ];

  items.forEach(item => {
    const element = document.createElement("div");
    element.className = "profile-item";
    element.innerHTML = `
      <span>${item[0]}</span>
      <strong>${item[1]}</strong>
    `;
    card.appendChild(element);
  });

  extraContent.appendChild(card);
}


function renderLetter() {
  const letter = document.createElement("div");
  letter.className = "letter-card";

  const label = document.createElement("div");
  label.className = "letter-label";
  label.textContent = "PERSONAL MESSAGE / CONFIDENTIAL";

  const title = document.createElement("h3");
  title.textContent = "To Adrianna,";

  const body = document.createElement("p");
  body.className = "letter-body";
  body.textContent = birthdayLetter;

  const signature = document.createElement("div");
  signature.className = "letter-signature";
  signature.textContent = "I love you like all fire. ♡";

  letter.append(label, title, body, signature);
  extraContent.appendChild(letter);
}


/* ======================================
   BACKGROUND STARS
====================================== */

function createStars() {
  const field = document.getElementById("starField");
  const symbols = ["✦", "✧", "·", "⋆"];

  for (let i = 0; i < 55; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.fontSize = `${8 + Math.random() * 12}px`;
    star.style.animationDelay = `${Math.random() * 5}s`;
    star.style.animationDuration = `${3 + Math.random() * 5}s`;

    field.appendChild(star);
  }
}


/* ======================================
   SYSTEM TOAST NOTIFICATIONS
====================================== */

let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}


/* ======================================
   EVENT LISTENERS
====================================== */

startButton.addEventListener("click", startStory);

previousButton.addEventListener("click", () => {
  moveChapter(-1);
});

nextButton.addEventListener("click", () => {
  moveChapter(1);
});

restartButton.addEventListener("click", restartStory);

homeButton.addEventListener("click", event => {
  event.preventDefault();
  goHome();
});

document.addEventListener("keydown", event => {
  if (!storyScreen.classList.contains("active")) return;

  if (event.key === "ArrowRight") {
    moveChapter(1);
  }

  if (event.key === "ArrowLeft") {
    moveChapter(-1);
  }
});


/* ======================================
   INITIALIZE WEBSITE
====================================== */

createStars();

console.log("THE 22ND SCENARIO: SYSTEM INITIALIZED.");