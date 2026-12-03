const filmDataUrl = new URL("./data/stage-1-simple-collection/films.json", document.baseURI);
const featured = document.querySelector("#featured-film");
const archiveHeading = document.querySelector("#archive-heading");
const archive = document.querySelector("#film-archive");
const statusMessage = document.querySelector("#archive-status");
const filters = document.querySelector("#film-filters");
const cardTemplate = document.querySelector("#film-card");

function formatRuntime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "Runtime unavailable";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${String(remainingSeconds).padStart(2, "0")}s`;
}

function setPoster(container, film) {
  const poster = container.querySelector("img");
  const posterFallback = container.querySelector(".poster-unavailable");

  function showPosterFallback() {
    poster.remove();
    posterFallback.hidden = false;
  }

  if (film.poster) {
    poster.addEventListener("error", showPosterFallback, { once: true });
    poster.alt = film.posterAlt ?? "";
    // Resolve images/film-01.svg from the JSON's data folder.
    poster.src = new URL(film.poster, filmDataUrl).href;
  } else {
    showPosterFallback();
  }
}

function renderFeaturedFilm(film) {
  if (!film) return;

  setPoster(featured, film);
  featured.querySelector(".film-form").textContent = film.form;
  featured.querySelector(".film-country").textContent = film.country;
  featured.querySelector(".film-runtime").textContent = formatRuntime(film.runtimeSeconds);
  featured.querySelector(".featured-genre").textContent = [film.year, film.genre].filter(Boolean).join(" / ");
  featured.querySelector("h1").textContent = film.title;
  featured.querySelector("p").textContent = film.synopsis;
  featured.hidden = false;
}

function createFilmCard(film) {
  const card = cardTemplate.content.cloneNode(true);
  setPoster(card, film);

  card.querySelector(".film-id").textContent = film.id;
  card.querySelector(".film-form").textContent = film.form;
  card.querySelector(".film-country").textContent = film.country;
  card.querySelector(".film-runtime").textContent = formatRuntime(film.runtimeSeconds);
  card.querySelector(".meta").textContent = [film.year, film.genre].filter(Boolean).join(" / ");
  card.querySelector("h3").textContent = film.title;
  card.querySelector("p").textContent = film.synopsis;
  return card;
}

function renderFilms(films, form = "") {
  const matches = form ? films.filter((film) => film.form === form) : films;
  archive.replaceChildren(...matches.map(createFilmCard));

  const label = films.length === 1 ? "film" : "films";
  statusMessage.textContent = matches.length
    ? `Showing ${matches.length} of ${films.length} ${label}.`
    : "No films to display.";
}

function addFilters(films) {
  const forms = [...new Set(films.map((film) => film.form).filter(Boolean))].sort();
  if (forms.length < 2) return;

  const buttons = ["", ...forms].map((form) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = form || "All forms";
    button.setAttribute("aria-pressed", String(form === ""));

    button.addEventListener("click", () => {
      for (const filterButton of buttons) {
        filterButton.setAttribute("aria-pressed", String(filterButton === button));
      }
      renderFilms(films, form);
      archiveHeading.focus();
    });
    return button;
  });

  filters.append(...buttons);
  filters.hidden = false;
}

async function loadFilmArchive() {
  statusMessage.textContent = "Loading films…";

  try {
    const response = await fetch(filmDataUrl);
    if (!response.ok) throw new Error(`Film data returned HTTP ${response.status}`);

    const films = await response.json();
    if (!Array.isArray(films)) throw new Error("Film data must be an array");

    renderFeaturedFilm(films[0]);
    renderFilms(films);
    addFilters(films);
  } catch (error) {
    console.error("Could not load the film archive.", error);
    statusMessage.textContent = "Could not load the film archive. Try refreshing the page.";
  }
}

loadFilmArchive();