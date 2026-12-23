import ContactForm from '../components/ContactForm.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { portfolio } from '../data/portfolio.js'
import { Link } from 'react-router-dom'

function Contact({ featured = false }) {
  const { contact } = portfolio

  return (
    <section
      className={`content-section contact-section${featured ? ' contact-section--home' : ''}`}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="section-wrap">
        <SectionTitle index="06" eyebrow="Have an idea in mind?" id="contact-title">
          Let’s create something <span className="type-muted">different.</span>
        </SectionTitle>
        <div className="contact-layout">
          <div className="contact-details" data-reveal>
            <p className="contact-invite">Reach out using the form below.</p>
            {contact.email && <a className="contact-link" href={`mailto:${contact.email}`}>{contact.email}</a>}
            {contact.links.map(({ label, href }) => (
              <a className="contact-link" href={href} key={href} target="_blank" rel="noreferrer">
                {label}<span aria-hidden="true"> ↗</span>
              </a>
            ))}
          </div>
          <div className="contact-form-wrap" data-reveal>
            <ContactForm />
          </div>
        </div>
        <footer className="site-footer">
          <span>{portfolio.brand}</span>
          <span>{portfolio.name}</span>
          <Link to="/">Back to home ↑</Link>
        </footer>
      </div>
    </section>
  )
}

export default Contact
