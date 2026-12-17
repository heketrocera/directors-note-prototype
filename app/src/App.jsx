import { useState } from 'react'
//useState is a React Hook that lets a component remember a value between renders. 
//in filmFrame, it rememvers when the poster failed to load
import films from './data/films.json'

function formatRuntime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return 'Runtime unavailable'

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = String(seconds % 60).padStart(2, '0')
  return `${minutes}m ${remainingSeconds}s`
}
  //The braces pull three props out of the object React passes to the function.  
function FilmFrame({ film, label, featured = false }) {
  //later in the component, featured controls image loading.
  //the homepage's featured image uses eager, while archive card use lazy, which lets the browser defer loading images farther down the page
  const [posterFailed, setPosterFailed] = useState(false)
  //each frame starts with posterFailed set to false. If its image fails to load, the image's onError handler calls setPosterFailed(true). React renders that frame again and displays poster unavailable. each filmframe has its own state, a missing image only affects its own frame
  const { aspectRatio, filmGauge } = film || {}
  //once the filmframe has the film record from films.json passed from the filmcard, it checks if the aspect ratio is a finite number and greater than 0. If so, it sets the frameStyle to include the aspect ratio as a CSS variable. It also formats the label to include the film gauge and aspect ratio if available.
 //gives local variables called aspectRatio & filmGauge. if film is missing, | | {} supplies an empty object and both variables become undefined.
  const hasRatio = Number.isFinite(aspectRatio) && aspectRatio > 0
  const frameStyle = hasRatio ? { '--ratio': aspectRatio } : undefined
  //if hasRatio is true, create a style object! otherwise, leave frameStyle undefined.
  //the ? introduces the value to use when the condition is true. The : introduces the value to use when its false
 //when hasRatio is true, and aspect ratio is for example 2.39, the frameStyle becomes a javascript object like { '--ratio': 2.39 }. React converts that to a string and applies it as an inline style on the div with class still. The CSS variable --ratio is used in the CSS to set the aspect ratio of the frame.
  const formatLabel = [filmGauge, hasRatio ? `${aspectRatio}:1` : null]
  .filter(Boolean)
  .join(' / ')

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
//importing filmrecords from films.json and passing each film object as a prop to the FilmCard component to display the film poster and metadata
      //film is the prop that carries the filmrecord into FilmFrame
function FilmCard({ film }) {
  return (
    <article className="entry">
      //renders filmframe
       <FilmFrame film={film} label={film.id} />
      <div className="meta">{[film.year, film.genre].filter(Boolean).join(' / ')}</div>
      <h3>{film.title}</h3>
      <p>{film.synopsis}</p>
    </article>
  )
}

function Masthead() {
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
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="shell" id="top">
        <Masthead />
        <main>
          {films[0] && <FeaturedFilm film={films[0]} />}
          <section id="archive" aria-labelledby="archive-heading">
            <div className="sectionhead">
              <div>
                <span className="kicker">DIRECTORY / 01</span>
                <h2 id="archive-heading">Film archive</h2>
              </div>
            </div>
            <div className="technical-divider" />
            <div className="archive" id="film-archive">
              {films.map((film) => <FilmCard key={film.id} film={film} />)}
            </div>
          </section>
          <UtilitySections />
        </main>
        <Footer />
      </div>
    </>
  )
}
