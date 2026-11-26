/* =========================================================
   WEEBVERSE - CUSTOM JAVASCRIPT
========================================================= */


/* =========================
   TYPEWRITER EFFECT
========================= */

const typewriter = document.getElementById("typewriter");

const words = [
  "Anime",
  "Movies",
  "Series",
  "Everything"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

const typingSpeed = 100;
const deletingSpeed = 60;
const pauseAfterWord = 1200;


function typeEffect() {

  const currentWord = words[wordIndex];

  if (!deleting) {

    typewriter.textContent =
      currentWord.substring(0, characterIndex + 1);

    characterIndex++;

    if (characterIndex === currentWord.length) {
      deleting = true;

      setTimeout(typeEffect, pauseAfterWord);
      return;
    }

  } else {

    typewriter.textContent =
      currentWord.substring(0, characterIndex - 1);

    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;

      wordIndex++;

      if (wordIndex >= words.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(
    typeEffect,
    deleting ? deletingSpeed : typingSpeed
  );
}

typeEffect();


/* =========================
   NAVBAR ACTIVE LINK
========================= */

const navLinks = document.querySelectorAll(".nav-center .nav-link");

navLinks.forEach(link => {

  link.addEventListener("click", function () {

    navLinks.forEach(item => {
      item.classList.remove("active");
    });

    this.classList.add("active");

    // Close Bootstrap mobile menu after clicking
    const navbarCollapse = document.getElementById("weebNav");

    if (
      navbarCollapse.classList.contains("show") &&
      window.innerWidth < 992
    ) {
      const collapseInstance =
        bootstrap.Collapse.getInstance(navbarCollapse);

      if (collapseInstance) {
        collapseInstance.hide();
      }
    }
  });
});


/* =========================
   SEARCH
========================= */

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

searchForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const query = searchInput.value.trim();

  if (query === "") {

    searchMessage.textContent =
      "Please enter a movie or anime title.";

    searchInput.focus();

    return;
  }

  searchMessage.textContent =
    `Searching WeebVerse for "${query}"...`;

  /*
    FRONT-END ONLY:
    At this stage, this does not connect to a database
    or streaming API. Later, a real search system can
    be connected here.
  */
});


/* =========================
   SMOOTH SCROLL + NAV UPDATE
========================= */

const sections = document.querySelectorAll("main section[id]");

const observerOptions = {
  root: null,
  rootMargin: "-35% 0px -55% 0px",
  threshold: 0
};

const sectionObserver = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        const id = entry.target.getAttribute("id");

        navLinks.forEach(link => {
          link.classList.remove("active");

          if (
            link.getAttribute("href") === `#${id}`
          ) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  observerOptions
);

sections.forEach(section => {
  sectionObserver.observe(section);
});


/* =========================
   SMALL SCROLL NAVBAR EFFECT
========================= */

const navbar = document.querySelector(".weeb-navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 30) {

    navbar.style.boxShadow =
      "0 0 30px rgba(0, 255, 102, 0.13)";

  } else {

    navbar.style.boxShadow =
      "0 0 25px rgba(0, 255, 102, 0.08)";
  }
});
