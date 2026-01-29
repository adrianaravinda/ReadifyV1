document.addEventListener("DOMContentLoaded", () => {
  const soundRain = document.getElementById("soundRain");
  const soundCafe = document.getElementById("soundCafe");
  const soundForest = document.getElementById("soundForest");
  const soundStop = document.getElementById("soundStop");
  const nowPlaying = document.getElementById("nowPlaying");
  const completedList = document.getElementById("completedList");
  const completedSummary = document.getElementById("completedSummary");

  // Map sound buttons to audio sources and labels.
  const soundConfig = {
    rain: { button: soundRain, label: "Rain", src: "sounds/rain.mp3" },
    cafe: { button: soundCafe, label: "Cafe", src: "sounds/cafe.mp3" },
    forest: { button: soundForest, label: "Forest", src: "sounds/forest.mp3" }
  };

  const sounds = {};
  let currentKey = null;
  let currentAudio = null;

  function setStatus(text) {
    nowPlaying.textContent = text;
  }

  function setActiveButton(activeKey) {
    Object.keys(soundConfig).forEach((key) => {
      const btn = soundConfig[key].button;
      if (btn) btn.classList.toggle("active-sound", key === activeKey);
    });
  }

  function stopSound() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    currentKey = null;
    currentAudio = null;
    setActiveButton(null);
    setStatus("Not playing");
  }

  function toggleSound(key) {
    const config = soundConfig[key];
    const audio = sounds[key];

    // Stop any other sound first.
    if (currentKey && currentKey !== key) {
      stopSound();
    }

    // Toggle pause/resume on the same sound.
    if (currentAudio === audio && !audio.paused) {
      audio.pause();
      setStatus(`Paused: ${config.label}`);
      return;
    }

    currentKey = key;
    currentAudio = audio;
    setActiveButton(key);

    audio.play().then(() => {
      setStatus(`Now Playing: ${config.label}`);
    }).catch(() => {
      setStatus("Unable to load sound");
    });
  }

  // Create audio elements and attach error handlers.
  Object.keys(soundConfig).forEach((key) => {
    const audio = new Audio(soundConfig[key].src);
    sounds[key] = audio;

    audio.addEventListener("error", () => {
      if (currentKey === key) {
        setStatus("Unable to load sound");
      }
    });

    audio.addEventListener("ended", () => {
      if (currentKey === key) {
        stopSound();
      }
    });
  });

  // Sound button events.
  soundRain.addEventListener("click", () => toggleSound("rain"));
  soundCafe.addEventListener("click", () => toggleSound("cafe"));
  soundForest.addEventListener("click", () => toggleSound("forest"));
  soundStop.addEventListener("click", stopSound);

  // Completed books logic (preserved).
  function renderCompleted() {
    const list = getFromLS("readify_completed", []);
    completedList.innerHTML = "";
    if (list.length === 0) {
      completedList.innerHTML = "<small>No books completed yet.</small>";
      completedSummary.textContent = "You've completed 0 books so far.";
      return;
    }

    list.forEach((item) => {
      const row = document.createElement("div");
      row.className = "card";
      row.innerHTML = `<strong>${item.title}</strong><br><small>Finished on ${item.date}</small>`;
      completedList.appendChild(row);
    });

    completedSummary.textContent = `You've completed ${list.length} book(s).`;
  }

  function markCompleted() {
    const title = prompt("Enter the title of the book you finished:");
    if (!title) return;
    const list = getFromLS("readify_completed", []);
    list.push({ title, date: new Date().toLocaleDateString() });
    saveToLS("readify_completed", list);
    renderCompleted();
  }

  completedSummary.addEventListener("click", markCompleted);

  renderCompleted();
  setupScrollReveal();
  setupBackToTop();
  registerServiceWorker();
});
