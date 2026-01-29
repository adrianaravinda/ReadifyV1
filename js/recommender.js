document.addEventListener("DOMContentLoaded", () => {
  const recGenre = document.getElementById("recGenre");
  const recLength = document.getElementById("recLength");
  const recommendBtn = document.getElementById("recommendBtn");
  const pickAgainBtn = document.getElementById("pickAgainBtn");
  const saveRecBtn = document.getElementById("saveRecBtn");
  const recTitle = document.getElementById("recTitle");
  const recAuthor = document.getElementById("recAuthor");
  const recMeta = document.getElementById("recMeta");
  const readingList = document.getElementById("readingList");

  let currentRec = null;

  function getFilteredBooks() {
    const genre = recGenre.value;
    const length = recLength.value;

    return window.READIFY_BOOKS.filter((book) => {
      const matchesGenre = genre === "all" || book.genre === genre;
      const matchesLength = length === "all" || book.length === length;
      return matchesGenre && matchesLength;
    });
  }

  function pickRecommendation() {
    const filtered = getFilteredBooks();
    if (filtered.length === 0) {
      recTitle.textContent = "No matches found";
      recAuthor.textContent = "Try another filter.";
    recMeta.textContent = `${random.genre} - ${random.pages} pages`;
      currentRec = null;
      return;
    }

    const random = filtered[Math.floor(Math.random() * filtered.length)];
    currentRec = random;
    recTitle.textContent = random.title;
    recAuthor.textContent = random.author;
    recMeta.textContent = `${random.genre} - ${random.pages} pages`;
  }

  function animatePickAgain() {
    const card = document.querySelector(".rec-card");
    card.classList.add("pick-again");
    setTimeout(() => card.classList.remove("pick-again"), 400);
  }

  function saveRecommendation() {
    if (!currentRec) return;
    const list = getFromLS("readify_reading_list", []);
    const exists = list.some((item) => item.id === currentRec.id);
    if (!exists) {
      list.push(currentRec);
      saveToLS("readify_reading_list", list);
      renderReadingList();
    }
  }

  function renderReadingList() {
    const list = getFromLS("readify_reading_list", []);
    readingList.innerHTML = "";
    if (list.length === 0) {
      readingList.innerHTML = "<small>No saved books yet.</small>";
      return;
    }

    list.slice(0, 4).forEach((book) => {
      const item = document.createElement("div");
      item.className = "card";
      item.innerHTML = `<strong>${book.title}</strong><br><small>${book.author}</small>`;
      readingList.appendChild(item);
    });
  }

  recommendBtn.addEventListener("click", pickRecommendation);
  pickAgainBtn.addEventListener("click", () => {
    animatePickAgain();
    pickRecommendation();
  });
  saveRecBtn.addEventListener("click", saveRecommendation);

  pickRecommendation();
  renderReadingList();
  setupScrollReveal();
  setupBackToTop();
  registerServiceWorker();
});
