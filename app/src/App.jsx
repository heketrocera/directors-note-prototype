import { useRef, useState } from 'react'
import films from './data/films.json'

const filmForms = [...new Set(films.map((film) => film.form).filter(Boolean))].sort()

function formatRuntime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return 'Runtime unavailable'

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = String(seconds % 60).padStart(2, '0')
  return `${minutes}m ${remainingSeconds}s`
}

function FilmFrame({ film, label, featured = false }) {
  const [posterFailed, setPosterFailed] = useState(false)
  const { aspectRatio, filmGauge } = film
  const hasRatio = Number.isFinite(aspectRatio) && aspectRatio > 0
  const frameStyle = hasRatio ? { '--ratio': aspectRatio } : undefined
  const formatLabel = [filmGauge, hasRatio ? `${aspectRatio}:1` : null].filter(Boolean).join(' / ')

  return (
    <>
      <div className="frame-label">
        <span>{label}</span>
        <span>{film.form}</span>
      </div>
      <div className="still" style={frameStyle}>
        {film.poster && !posterFailed ? (
          <img
            src={`${import.meta.env.BASE_URL}films/${film.poster}`}
            alt={film.posterAlt ?? ''}
            loading={featured ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setPosterFailed(true)}
          />
        ) : (
          <span className="poster-unavailable">Poster unavailable</span>
        )}
        <div className="viewfinder" aria-hidden="true" />
      </div>
      <div className="frame-footer">
        <span>{film.country}</span>
        {formatLabel ? <span>{formatLabel}</span> : <span className="ticks" aria-hidden="true" />}
        <span>{formatRuntime(film.runtimeSeconds)}</span>
      </div>
    </>
  )
}

function FeaturedFilm({ film }) {
  return (
    <section className="hero" id="featured-film" aria-labelledby="featured-title">
      <div className="hero-image">
        <FilmFrame film={film} label="CH.01 // FEATURED" featured />
      </div>
      <div className="hero-copy">
        <div className="kicker">
          <span className="square" aria-hidden="true" />
          <span>{[film.year, film.genre].filter(Boolean).join(' / ')}</span>
        </div>
        <h1 id="featured-title">{film.title}</h1>
        <div className="short-divider" />
        <p>{film.synopsis}</p>
        <a className="read" href="#archive">Browse the archive</a>
      </div>
    </section>
  )
}

function FilmCard({ film }) {
  return (
    <article className="entry">
      <FilmFrame film={film} label={film.id} />
      <div className="meta">{[film.year, film.genre].filter(Boolean).join(' / ')}</div>
      <h3>{film.title}</h3>
      <p>{film.synopsis}</p>
    </article>
  )
}

function Masthead({ selectedForm, onFormChange }) {
  return (
    <header>
      <div className="system-bar">
        <span>■ DN / ONLINE</span>
        <span>INDEPENDENT CINEMA ARCHIVE</span>
        <span>SYS.01</span>
      </div>
      <div className="mast">
        <a className="logo animated-logo" href="#top" aria-label="Directors Notes — Home">
          <dotlottie-wc
            src={`${import.meta.env.BASE_URL}media/DNtrim.lottie`}
            autoplay={true}
            aria-hidden="true"
          />
        </a>
        <div className="tag">
          Independent cinema<br />
          Film journal / archive<br />
          <span>EST. [----]</span>
        </div>
        <nav className="primary">
          <a href="#archive">Films</a>
          <a href="#archive">Interviews</a>
          <a href="#archive">Features</a>
          <a href="#submission">Submit</a>
          <a href="#newsletter">About</a>
        </nav>
      </div>
      <div className="technical-divider" />
      {filmForms.length >= 2 && (
        <div className="secondary" id="film-filters" role="group" aria-label="Filter films by form">
          <span className="nav-label" aria-hidden="true">Film form</span>
          {['', ...filmForms].map((form) => (
            <button
              key={form}
              type="button"
              aria-pressed={form === selectedForm}
              onClick={() => onFormChange(form)}
            >
              {form || 'All forms'}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}

function UtilitySections() {
  return (
    <>
      <div className="technical-divider" />
      <div className="utility">
        <section className="newsletter" id="newsletter">
          <div className="kicker">CHANNEL 01 / CORRESPONDENCE</div>
          <h2>Films worth finding.</h2>
          <p>Receive new articles, interviews and discoveries from the world of independent cinema.</p>
          <form onSubmit={(event) => event.preventDefault()}>
            <input type="email" aria-label="Email address" placeholder="ENTER EMAIL ADDRESS" required />
            <button type="button">Subscribe</button>
          </form>
          <div className="panel-decoration">
            <span className="ticks" />
            <span>DN / MAIL.01</span>
          </div>
        </section>

        <section id="submission">
          <div className="kicker">CHANNEL 02 / OPEN CALL</div>
          <h2>Submit your film.</h2>
          <p>Share your work with the journal.</p>
          <a className="read" href="#submission">Submission details</a>
        </section>

        <section>
          <div className="kicker">CHANNEL 03 / ELSEWHERE</div>
          <h2>Beyond the page.</h2>
          <a className="read" href="https://www.youtube.com/">YouTube</a>
        </section>
      </div>
    </>
  )
}

function Footer() {
  return (
    <footer>
      <div className="technical-divider" />
      <div className="footer-content">
        <span>DN // INDEPENDENT CINEMA</span>
        <a href="#submission">Filmway</a>
        <a href="#">Cookie policy</a>
        <a href="#top">Return to top</a>
      </div>
      <div className="system-bar">
        <span>■ END OF TRANSMISSION</span>
        <span>DN_SYS.01</span>
      </div>
    </footer>
  )
}

export default function App() {
  const [selectedForm, setSelectedForm] = useState('')
  const archiveHeading = useRef(null)
  const visibleFilms = selectedForm
    ? films.filter((film) => film.form === selectedForm)
    : films
  const filmCountLabel = films.length === 1 ? 'film' : 'films'

  function selectForm(form) {
    setSelectedForm(form)
    archiveHeading.current?.focus()
  }

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="shell" id="top">
        <Masthead selectedForm={selectedForm} onFormChange={selectForm} />
        <main>
          {films[0] && <FeaturedFilm film={films[0]} />}
          <section id="archive" aria-labelledby="archive-heading">
            <div className="sectionhead">
              <div>
                <span className="kicker">DIRECTORY / 01</span>
                <h2 id="archive-heading" ref={archiveHeading} tabIndex={-1}>Film archive</h2>
              </div>
            </div>
            <div className="technical-divider" />
            <p className="archive-status" role="status">
              {visibleFilms.length
                ? `Showing ${visibleFilms.length} of ${films.length} ${filmCountLabel}.`
                : 'No films to display.'}
            </p>
            <div className="archive" id="film-archive">
              {visibleFilms.map((film) => <FilmCard key={film.id} film={film} />)}
            </div>
          </section>
          <UtilitySections />
        </main>
        <Footer />
      </div>
    </>
  )
}
