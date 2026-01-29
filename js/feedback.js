document.addEventListener("DOMContentLoaded", () => {
  const fbName = document.getElementById("fbName");
  const fbEmail = document.getElementById("fbEmail");
  const fbMessage = document.getElementById("fbMessage");
  const fbSubmit = document.getElementById("fbSubmit");
  const fbMsg = document.getElementById("fbMsg");
  
  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  function showError(input, message) {
    input.classList.add("input-error");
    fbMsg.textContent = message;
    fbMsg.className = "msg-error";
  }

  function clearErrors() {
    [fbName, fbEmail, fbMessage].forEach((input) => input.classList.remove("input-error"));
  }

  function saveFeedback() {
    clearErrors();
    const name = fbName.value.trim();
    const email = fbEmail.value.trim();
    const message = fbMessage.value.trim();

    if (!name) {
      showError(fbName, "Please enter your name.");
      return;
    }
    if (!isValidEmail(email)) {
      showError(fbEmail, "Please enter a valid email.");
      return;
    }
    if (message.length < 10) {
      showError(fbMessage, "Message should be at least 10 characters.");
      return;
    }

    const feedbackList = getFromLS("readify_feedback", []);
    feedbackList.push({ name, email, message, date: new Date().toISOString() });
    saveToLS("readify_feedback", feedbackList);

    fbMsg.textContent = "Thanks for your feedback! We saved it locally.";
    fbMsg.className = "msg-success";
    fbName.value = "";
    fbEmail.value = "";
    fbMessage.value = "";
  }

  fbSubmit.addEventListener("click", (event) => {
    event.preventDefault();
    saveFeedback();
  });

  const faqItems = document.querySelectorAll("[data-faq]");

  faqItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    header.addEventListener("click", () => {
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("active");
        }
      });
      item.classList.toggle("active");
    });
  });

  setupScrollReveal();
  setupBackToTop();
  registerServiceWorker();
});
