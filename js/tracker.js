document.addEventListener("DOMContentLoaded", () => {
  const totalPages = document.getElementById("totalPages");
  const pagesRead = document.getElementById("pagesRead");
  const speedPerDay = document.getElementById("speedPerDay");
  const calcBtn = document.getElementById("calcBtn");
  const saveProgressBtn = document.getElementById("saveProgressBtn");
  const percentText = document.getElementById("percentText");
  const progressFill = document.getElementById("progressFill");
  const finishEstimate = document.getElementById("finishEstimate");
  const trackerMsg = document.getElementById("trackerMsg");

  function showMessage(text, type) {
    trackerMsg.textContent = text;
    trackerMsg.className = type;
  }

  function calculateProgress() {
    const total = Number(totalPages.value);
    const read = Number(pagesRead.value);
    const speed = Number(speedPerDay.value);

    if (!total || !read || !speed || total <= 0 || read < 0 || speed <= 0) {
      showMessage("Please enter valid positive numbers.", "msg-error");
      return;
    }

    const percent = Math.min((read / total) * 100, 100);
    percentText.textContent = `${percent.toFixed(1)}% completed`;
    progressFill.style.width = `${percent}%`;

    const remainingPages = Math.max(total - read, 0);
    const daysLeft = Math.ceil(remainingPages / speed);
    finishEstimate.textContent = `Estimated finish in ${daysLeft} day(s).`;
    showMessage("Progress updated!", "msg-success");
  }

  function saveProgress() {
    const data = {
      total: totalPages.value,
      read: pagesRead.value,
      speed: speedPerDay.value
    };
    saveToLS("readify_tracker", data);
    showMessage("Progress saved to your device.", "msg-success");
  }

  function loadProgress() {
    const data = getFromLS("readify_tracker", null);
    if (data) {
      totalPages.value = data.total;
      pagesRead.value = data.read;
      speedPerDay.value = data.speed;
      calculateProgress();
    }
  }

  calcBtn.addEventListener("click", calculateProgress);
  saveProgressBtn.addEventListener("click", saveProgress);

  loadProgress();
  setupScrollReveal();
  setupBackToTop();
  registerServiceWorker();
});
