import { useState } from 'react'

const endpoint = import.meta.env.VITE_CONTACT_API_URL?.trim() ?? ''

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState({
    type: endpoint ? 'info' : 'error',
    message: endpoint
      ? 'Messages are sent securely to the configured portfolio API.'
      : 'Message delivery is disabled until VITE_CONTACT_API_URL is configured.',
  })

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return
    const form = event.currentTarget

    if (!endpoint) {
      setFeedback({
        type: 'error',
        message: 'No message was sent. Configure VITE_CONTACT_API_URL to enable delivery.',
      })
      return
    }

    let destination
    try {
      destination = new URL(endpoint, window.location.origin)
      if (!['http:', 'https:'].includes(destination.protocol)) {
        throw new Error('The configured contact API must use HTTP or HTTPS.')
      }
      if (window.location.protocol === 'https:' && destination.protocol !== 'https:') {
        throw new Error('The contact API must use HTTPS on this secure page.')
      }
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'The configured contact API URL is invalid.',
      })
      return
    }

    const formData = new FormData(form)
    const payload = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    }

    setIsSubmitting(true)
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 15000)

    try {
      const response = await fetch(destination, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      if (!response.ok) {
        throw new Error(`The contact service responded with status ${response.status}.`)
      }

      form.reset()
      setFeedback({
        type: 'success',
        message: 'Your message was sent successfully.',
      })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error
          ? error.message
          : 'The message could not be sent. Please try again later.',
      })
    } finally {
      window.clearTimeout(timeoutId)
      setIsSubmitting(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input autoComplete="name" name="name" required maxLength={120} />
      </label>
      <label>
        Email address
        <input
          autoComplete="email"
          name="email"
          type="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required maxLength={5000} />
      </label>
      <button
        className="button button-primary"
        type="submit"
        disabled={!endpoint || isSubmitting}
      >
        {isSubmitting ? 'Sending…' : endpoint ? 'Send message' : 'Delivery not configured'}
      </button>
      <p className={`form-feedback is-${feedback.type}`} role="status" aria-live="polite">
        {feedback.message}
      </p>
    </form>
  )
}

export default ContactForm
