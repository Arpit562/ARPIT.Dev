
import { useState } from 'react'

const endpoint = import.meta.env.VITE_CONTACT_API_URL?.trim() ?? ''

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState({
    type: endpoint ? 'info' : 'error',
    message: endpoint
      ? 'Your message will be sent through our contact service.'
      : 'Message delivery is not configured yet.',
  })

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    const form = event.currentTarget

    if (!endpoint) {
      setFeedback({
        type: 'error',
        message: 'Contact service is not configured.',
      })
      return
    }

    let destination

    try {
      destination = new URL(endpoint, window.location.origin)

      if (!['http:', 'https:'].includes(destination.protocol)) {
        throw new Error('Contact API must use HTTP or HTTPS.')
      }

      if (
        window.location.protocol === 'https:' &&
        destination.protocol !== 'https:'
      ) {
        throw new Error('Contact API must use HTTPS.')
      }
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || 'Invalid API URL.',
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
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      15000
    )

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

      let result = {}

      try {
        result = await response.json()
      } catch {
        throw new Error('Invalid response received from contact service.')
      }

      if (!response.ok) {
        const errorMessage =
          typeof result.message === 'string'
            ? result.message
            : 'Unable to send your message.'

        throw new Error(errorMessage)
      }

      form.reset()

      const emailFailed = result.message
        ?.toLowerCase()
        .includes('email notification failed')

      setFeedback({
        type: emailFailed ? 'warning' : 'success',
        message:
          result.message ||
          'Your message has been received successfully.',
      })
    } catch (error) {
      setFeedback({
        type: 'error',
        message:
          error.name === 'AbortError'
            ? 'Request timed out. Please try again.'
            : error.message ||
              'Message could not be sent. Please try again later.',
      })
    } finally {
      window.clearTimeout(timeoutId)
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Your name
        <input
          autoComplete="name"
          name="name"
          required
          maxLength={120}
        />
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
        <textarea
          name="message"
          rows={5}
          required
          maxLength={5000}
        />
      </label>

      <button type="submit" disabled={!endpoint || isSubmitting}>
        {isSubmitting
          ? 'Sending…'
          : endpoint
            ? 'Send message'
            : 'Delivery not configured'}
      </button>

      <p
        role="status"
        aria-live="polite"
        data-status={feedback.type}
      >
        {feedback.message}
      </p>
    </form>
  )
}

export default ContactForm
