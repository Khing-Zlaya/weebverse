/* =========================================================
   WEEBVERSE JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const mobileMenuButton =
    document.getElementById("mobileMenuButton");

const mobileNavigation =
    document.getElementById("mobileNavigation");


mobileMenuButton.addEventListener("click", () => {

    mobileNavigation.classList.toggle("open");

    mobileMenuButton.classList.toggle("active");

});


/* Close mobile menu */

const mobileLinks =
    document.querySelectorAll(".mobile-nav-link");


mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileNavigation.classList.remove("open");

        mobileMenuButton.classList.remove("active");

    });

});



/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const navLinks =
    document.querySelectorAll(".cyber-nav-link");


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});



/* =========================================================
   ANIME DATA
========================================================= */

const animeData = [

    {
        title: "Attack on Titan",
        genre: "Action • Dark Fantasy",
        year: "2013",
        rating: "9.1",
        image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "Demon Slayer",
        genre: "Action • Fantasy",
        year: "2019",
        rating: "8.6",
        image: "https://images.unsplash.com/photo-1607604276583-eefb37a0b8b3?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "Jujutsu Kaisen",
        genre: "Action • Supernatural",
        year: "2020",
        rating: "8.7",
        image: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "One Piece",
        genre: "Adventure • Fantasy",
        year: "1999",
        rating: "9.0",
        image: "https://images.unsplash.com/photo-1614583224978-f5f6a4f7c4a5?auto=format&fit=crop&w=800&q=80"
    }

];



/* =========================================================
   MOVIE DATA
========================================================= */

const movieData = [

    {
        title: "Interstellar",
        genre: "Sci-Fi • Adventure",
        year: "2014",
        rating: "8.7",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "The Matrix",
        genre: "Sci-Fi • Action",
        year: "1999",
        rating: "8.7",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "Blade Runner 2049",
        genre: "Sci-Fi • Thriller",
        year: "2017",
        rating: "8.0",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "Dune",
        genre: "Sci-Fi • Adventure",
        year: "2021",
        rating: "8.0",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=800&q=80"
    }

];



/* =========================================================
   GENERATE ANIME CARDS
========================================================= */

function displayAnime() {

    const animeGrid =
        document.getElementById("animeGrid");

    animeGrid.innerHTML = "";


    animeData.forEach(anime => {

        const card = document.createElement("div");

        card.className =
            "col-12 col-sm-6 col-lg-3";


        card.innerHTML = `

            <div class="media-card">

                <div class="media-image">

                    <img
                        src="${anime.image}"
                        alt="${anime.title}">

                    <div class="media-overlay">

                        <button class="play-button">

                            <i class="bi bi-play-fill"></i>

                        </button>

                    </div>

                    <span class="media-type">
                        ANIME
                    </span>

                </div>


                <div class="media-info">

                    <h3>
                        ${anime.title}
                    </h3>

                    <p>
                        ${anime.genre}
                    </p>


                    <div class="media-meta">

                        <span>
                            ${anime.year}
                        </span>

                        <span class="rating">

                            <i class="bi bi-star-fill"></i>

                            ${anime.rating}

                        </span>

                    </div>

                </div>

            </div>

        `;


        animeGrid.appendChild(card);

    });

}



/* =========================================================
   GENERATE MOVIE CARDS
========================================================= */

function displayMovies() {

    const movieGrid =
        document.getElementById("movieGrid");

    movieGrid.innerHTML = "";


    movieData.forEach(movie => {

        const card = document.createElement("div");

        card.className =
            "col-12 col-sm-6 col-lg-3";


        card.innerHTML = `

            <div class="media-card">

                <div class="media-image">

                    <img
                        src="${movie.image}"
                        alt="${movie.title}">

                    <div class="media-overlay">

                        <button class="play-button">

                            <i class="bi bi-play-fill"></i>

                        </button>

                    </div>

                    <span class="media-type movie">
                        MOVIE
                    </span>

                </div>


                <div class="media-info">

                    <h3>
                        ${movie.title}
                    </h3>

                    <p>
                        ${movie.genre}
                    </p>


                    <div class="media-meta">

                        <span>
                            ${movie.year}
                        </span>

                        <span class="rating">

                            <i class="bi bi-star-fill"></i>

                            ${movie.rating}

                        </span>

                    </div>

                </div>

            </div>

        `;


        movieGrid.appendChild(card);

    });

}



/* =========================================================
   SEARCH
========================================================= */

const searchButton =
    document.getElementById("searchButton");

const searchInput =
    document.getElementById("searchInput");


searchButton.addEventListener("click", performSearch);


searchInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        performSearch();

    }

});


function performSearch() {

    const query =
        searchInput.value.trim().toLowerCase();


    if (query === "") {

        showSystemMessage(
            "SEARCH ERROR: ENTER A SEARCH QUERY."
        );

        return;

    }


    const animeResults =
        animeData.filter(item =>
            item.title.toLowerCase().includes(query)
        );


    const movieResults =
        movieData.filter(item =>
            item.title.toLowerCase().includes(query)
        );


    if (
        animeResults.length === 0 &&
        movieResults.length === 0
    ) {

        showSystemMessage(
            "NO RESULTS FOUND IN DATABASE."
        );

        return;

    }


    showSystemMessage(
        `${animeResults.length + movieResults.length} RESULT(S) FOUND.`
    );

}



/* =========================================================
   SYSTEM MESSAGE
========================================================= */

function showSystemMessage(message) {

    const messageBox =
        document.createElement("div");

    messageBox.className =
        "system-message";

    messageBox.textContent =
        message;


    document.body.appendChild(messageBox);


    setTimeout(() => {

        messageBox.classList.add("show");

    }, 10);


    setTimeout(() => {

        messageBox.classList.remove("show");

        setTimeout(() => {

            messageBox.remove();

        }, 300);

    }, 2500);

}



/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".section-heading, .feature-card, .stat-box"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "revealed"
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});



/* =========================================================
   INITIALIZE WEEBVERSE
========================================================= */

displayAnime();

displayMovies();

// ==========================================
// ANIMATED HERO STATISTICS
// ==========================================

const statNumbers = document.querySelectorAll(".stat-number");

function animateCounter(element) {

    const target = parseFloat(element.dataset.target);
    const suffix = element.dataset.suffix || "";

    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(currentTime) {

        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Smooth easing
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        let currentValue = target * easedProgress;

        if (target % 1 !== 0) {
            currentValue = currentValue.toFixed(1);
        } else {
            currentValue = Math.floor(currentValue).toLocaleString();
        }

        element.textContent = currentValue + suffix;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}


// Start counters when page loads
window.addEventListener("load", () => {

    statNumbers.forEach((stat) => {
        animateCounter(stat);
    });

});