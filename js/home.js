document.addEventListener("DOMContentLoaded", () => {
  const quotes = [
    {
      text: "Reading is a passport to endless adventures.",
      author: "Unknown"
    },
    {
      text: "A book is a friend you can revisit anytime.",
      author: "Nora Hayes"
    },
    {
      text: "Small pages can carry big ideas.",
      author: "Helena Ortiz"
    },
    {
      text: "Stories make our campus feel like home.",
      author: "Imran Patel"
    }
  ];

  const authorsOfDay = [
    {
      name: "Nora Hayes",
      desc: "Mystery writer who loves calm lakes and clever clues."
    },
    {
      name: "Helena Ortiz",
      desc: "Fantasy author known for vivid magical libraries."
    },
    {
      name: "Samir Roy",
      desc: "Adventure storyteller with a love for coastal tales."
    },
    {
      name: "Lina Desai",
      desc: "Writes gentle stories filled with wonder."
    },
    {
      name: "Rafael Kim",
      desc: "Science fiction author with hopeful first-contact ideas."
    },
    {
      name: "Sana Yoon",
      desc: "Creates city futures powered by friendship and courage."
    },
    {
      name: "Rowan Blake",
      desc: "Builds epic maps and adventurous quests."
    }
  ];

  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");
  const quoteDots = document.getElementById("quoteDots");
  const authorName = document.getElementById("authorName");
  const authorDesc = document.getElementById("authorDesc");

  let currentIndex = 0;

  function renderDots() {
    quoteDots.innerHTML = "";
    quotes.forEach((_, index) => {
      const dot = document.createElement("span");
      if (index === currentIndex) {
        dot.classList.add("active");
      }
      quoteDots.appendChild(dot);
    });
  }

  function updateQuote() {
    const quote = quotes[currentIndex];
    quoteText.textContent = quote.text;
    quoteAuthor.textContent = `-- ${quote.author}`;
    renderDots();
    currentIndex = (currentIndex + 1) % quotes.length;
  }

  function updateAuthorOfDay() {
    const today = new Date().getDay();
    const author = authorsOfDay[today % authorsOfDay.length];
    authorName.textContent = author.name;
    authorDesc.textContent = author.desc;
  }

  const newsletterBtn = document.getElementById("newsletterBtn");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");

  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  if (newsletterBtn) {
    newsletterBtn.addEventListener("click", () => {
      const email = newsletterEmail.value.trim();
      newsletterMsg.textContent = "";
      newsletterMsg.className = "";

      if (!isValidEmail(email)) {
        newsletterMsg.textContent = "Please enter a valid email address.";
        newsletterMsg.classList.add("msg-error");
        return;
      }

      const savedEmails = getFromLS("readify_newsletter", []);
      savedEmails.push({ email, date: new Date().toISOString() });
      saveToLS("readify_newsletter", savedEmails);
      newsletterMsg.textContent = "Subscribed! Check your inbox for a welcome note.";
      newsletterMsg.classList.add("msg-success");
      newsletterEmail.value = "";
    });
  }

  updateQuote();
  updateAuthorOfDay();
  setInterval(updateQuote, 4500);

  setupScrollReveal();
  setupBackToTop();
  registerServiceWorker();
});
