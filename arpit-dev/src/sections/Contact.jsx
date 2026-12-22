import { Link } from 'react-router-dom'
import ContactForm from '../components/ContactForm.jsx'
import { portfolio } from '../data/portfolio.js'

function Contact({ onNavigate }) {
  const { contact } = portfolio

  return (
    <section className="content-section contact-section" id="contact" data-room-section aria-labelledby="contact-title">
      <div className="section-content contact-content" data-reveal>
        <p className="section-kicker">06 / The final room</p>
        <h2 className="section-heading" id="contact-title">You have reached <em>the end.</em></h2>
        <p className="section-copy">
          The final room. Leave a message, or return to the entrance whenever you are ready.
        </p>
        <ContactForm />
        {contact.links.length > 0 && (
          <div className="contact-links" aria-label="Other contact links">
            {contact.links.map(({ label, href }) => (
              <a className="button" href={href} key={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </div>
        )}
        {onNavigate ? (
          <button className="return-link" type="button" onClick={() => onNavigate('home')}>
            Return to the entrance
          </button>
        ) : (
          <Link className="return-link" to="#home">Return to the entrance</Link>
        )}
      </div>
    </section>
  )
}

export default Contact
