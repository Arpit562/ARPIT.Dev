import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="content-section not-found-section" aria-labelledby="not-found-title">
      <div className="section-wrap">
        <p className="eyebrow"><span>404</span>Page not found</p>
        <h1 className="section-heading__title" id="not-found-title">
          This page is <span className="type-muted">off the map.</span>
        </h1>
        <p className="hero-description">
          The address may have changed. Head back home to continue exploring.
        </p>
        <Link className="button button--light" to="/">Back home <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  )
}

export default NotFound
