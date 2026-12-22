import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="content-section" aria-labelledby="not-found-title">
      <div className="section-content">
        <p className="section-kicker">Unknown room</p>
        <h1 className="section-heading" id="not-found-title">This door leads <em>nowhere.</em></h1>
        <p className="section-copy">That address does not match a room in this portfolio.</p>
        <Link className="button button-primary" to="/">Return home</Link>
      </div>
    </section>
  )
}

export default NotFound
