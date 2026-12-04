// CalmZone: a small collection of mindful reminders.
const quotes = [
  { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
  { text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.", author: "Thich Nhat Hanh" },
  { text: "Nothing can bring you peace but yourself.", author: "Ralph Waldo Emerson" },
  { text: "Within you, there is a stillness and a sanctuary to which you can retreat at any time.", author: "Hermann Hesse" },
  { text: "You are not behind. You are exactly where your next step begins.", author: "A gentle reminder" },
  { text: "Almost everything will seem better after a little rest and a deep breath.", author: "A gentle reminder" },
  { text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.", author: "Thich Nhat Hanh" },
  { text: "The quieter you become, the more you can hear.", author: "Ram Dass" },
  { text: "Every morning we are born again. What we do today is what matters most.", author: "Attributed to Buddha" },
  { text: "Be where you are; otherwise you will miss your life.", author: "Buddha" },
  { text: "Your calm mind is the ultimate weapon against your challenges.", author: "Bryant McGill" },
  { text: "Nature does not hurry, yet everything is accomplished.", author: "Lao Tzu" },
  { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
  { text: "Breathe. You are allowed to take your time.", author: "A gentle reminder" }
];

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");
let previousQuoteIndex = 0;

function newQuote() {
  let randomIndex;

  // Avoid showing the same quote twice in a row.
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (quotes.length > 1 && randomIndex === previousQuoteIndex);

  previousQuoteIndex = randomIndex;
  quoteText.textContent = quotes[randomIndex].text;
  quoteAuthor.textContent = "— " + quotes[randomIndex].author;
}

newQuoteBtn.addEventListener("click", newQuote);

// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
