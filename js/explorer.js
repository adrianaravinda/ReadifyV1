document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const genreFilter = document.getElementById("genreFilter");
  const clearFilters = document.getElementById("clearFilters");
  const bookGrid = document.getElementById("bookGrid");

  const modalOverlay = document.getElementById("modalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalCover = document.getElementById("modalCover");
  const modalSynopsis = document.getElementById("modalSynopsis");
  const modalSeriesList = document.getElementById("modalSeriesList");
  const modalReviewsBody = document.getElementById("modalReviewsBody");
  const modalClose = document.getElementById("modalClose");
  const addToListBtn = document.getElementById("addToListBtn");

  if (!searchInput || !genreFilter || !bookGrid) return;

  let currentBook = null;
  let activeAudio = null;
  let activeStatus = null;
  let activeButton = null;

  /* ---------- LocalStorage Helpers ---------- */
  function getFromLS(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveToLS(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  /* ---------- Audio Control ---------- */
  function stopActiveSound() {
    if (!activeAudio) return;
    activeAudio.pause();
    activeAudio.currentTime = 0;
    if (activeStatus) activeStatus.textContent = "Stopped";
    if (activeButton) {
      activeButton.classList.remove("is-playing");
      activeButton.textContent = "Preview Sound";
    }
    activeAudio = activeStatus = activeButton = null;
  }

  /* ---------- Render Books ---------- */
  function renderBooks(books) {
    stopActiveSound();
    bookGrid.innerHTML = "";

    books.forEach((book) => {
      const card = document.createElement("div");
      card.className = "card book-card reveal";

      card.innerHTML = `
        <div class="book-cover">
          <img src="${book.cover}" alt="${book.title} cover">
        </div>
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <span class="badge">${book.genre}</span>

        <div class="book-actions">
          <button class="btn btn-secondary view-btn">View Details</button>
          <button class="btn btn-secondary sound-btn">Preview Sound</button>
        </div>

        <div class="sound-status">Stopped</div>
      `;

      const viewBtn = card.querySelector(".view-btn");
      const soundBtn = card.querySelector(".sound-btn");
      const statusText = card.querySelector(".sound-status");

      viewBtn.addEventListener("click", () => openModal(book));

      if (!book.previewSound) {
        soundBtn.disabled = true;
        soundBtn.textContent = "No Preview";
        statusText.textContent = "No preview available";
      } else {
        const audio = new Audio(book.previewSound);

        audio.addEventListener("ended", stopActiveSound);

        soundBtn.addEventListener("click", () => {
          if (activeAudio && activeAudio !== audio) stopActiveSound();

          if (audio.paused) {
            audio.play();
            activeAudio = audio;
            activeStatus = statusText;
            activeButton = soundBtn;
            statusText.textContent = "Playing...";
            soundBtn.classList.add("is-playing");
            soundBtn.textContent = "Stop Preview";
          } else {
            stopActiveSound();
          }
        });
      }

      bookGrid.appendChild(card);
    });
  }

  /* ---------- Filter ---------- */
  function filterBooks() {
    const query = searchInput.value.toLowerCase();
    const genre = genreFilter.value;

    const filtered = window.READIFY_BOOKS.filter((book) => {
      return (
        (book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query)) &&
        (genre === "all" || book.genre === genre)
      );
    });

    if (!filtered.length) {
      bookGrid.innerHTML =
        `<p class="muted">No books found. Try a different search or genre.</p>`;
      return;
    }

    renderBooks(filtered);
    setupScrollReveal();
  }

  /* ---------- Modal ---------- */
  function openModal(book) {
    currentBook = book;

    modalTitle.textContent = book.title;
    modalCover.src = book.cover || "assets/img/books/default.jpg";
    modalCover.alt = `Cover of ${book.title}`;
    modalCover.onerror = () => {
      modalCover.src = "assets/img/books/default.jpg";
      modalCover.onerror = null;
    };
    modalSynopsis.textContent = book.synopsis || "No synopsis available.";

    modalSeriesList.innerHTML = "";
    const series = [...(book.prequels || []), ...(book.sequels || [])];

    if (!series.length) {
      modalSeriesList.innerHTML = "<li>No related books listed.</li>";
    } else {
      series.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        modalSeriesList.appendChild(li);
      });
    }

    modalReviewsBody.innerHTML = "";
    const reviews = book.reviews || [];

    if (!reviews.length) {
      modalReviewsBody.innerHTML =
        `<tr><td colspan="3">No reviews yet.</td></tr>`;
    } else {
      reviews.forEach((review) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${review.reviewer}</td>
          <td>${review.rating}</td>
          <td>${review.comment}</td>
        `;
        modalReviewsBody.appendChild(row);
      });
    }

    window.ReadifyAnimations?.openModal
      ? window.ReadifyAnimations.openModal()
      : (modalOverlay.style.display = "flex");

    modalOverlay.setAttribute("aria-hidden", "false");
    updateButtonLabel();
  }

  function closeModal() {
    window.ReadifyAnimations?.closeModal
      ? window.ReadifyAnimations.closeModal()
      : (modalOverlay.style.display = "none");

    modalOverlay.setAttribute("aria-hidden", "true");
  }

  /* ---------- Reading List ---------- */
  function toggleReadingList() {
    if (!currentBook) return;

    const list = getFromLS("readify_reading_list", []);
    const exists = list.some((b) => b.id === currentBook.id);

    const updated = exists
      ? list.filter((b) => b.id !== currentBook.id)
      : [...list, currentBook];

    saveToLS("readify_reading_list", updated);
  }

  function updateButtonLabel() {
    const list = getFromLS("readify_reading_list", []);
    const exists = list.some((b) => b.id === currentBook?.id);
    addToListBtn.textContent = exists
      ? "Remove from Reading List"
      : "Add to Reading List";
  }

  /* ---------- Events ---------- */
  searchInput.addEventListener("input", filterBooks);
  genreFilter.addEventListener("change", filterBooks);

  clearFilters.addEventListener("click", () => {
    searchInput.value = "";
    genreFilter.value = "all";
    filterBooks();
  });

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  addToListBtn.addEventListener("click", () => {
    toggleReadingList();
    updateButtonLabel();
  });

  /* ---------- Init ---------- */
  renderBooks(window.READIFY_BOOKS);
  setupScrollReveal();
  setupBackToTop();
  registerServiceWorker();
});
