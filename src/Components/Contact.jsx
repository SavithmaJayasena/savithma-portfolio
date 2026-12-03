import { useForm, ValidationError } from '@formspree/react'

const email = 'savithmajayasena@gmail.com'
const phone = '+94 74 066 2925'
const linkedin = 'https://www.linkedin.com/in/savithma-jayasena-136b34358/'
const github = 'https://github.com/SavithmaJayasena'

export default function Contact() {
  const [state, handleSubmit, reset] = useForm('xvkrppon')

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <h2 id="contact-title" className="heading">Get in Touch</h2>

      <div className="contact-layout">
        <div className="contact-details">
          <p>
            Have an internship or job opportunity, a project idea, or a question?
            Feel free to reach out.
          </p>

          <ul className="contact-methods">
            <li><a href={`mailto:${email}`}><span>Email</span>{email}</a></li>
            <li><a href={`tel:${phone.replaceAll(' ', '')}`}><span>Phone</span>{phone}</a></li>
          </ul>

          <ul className="contact-socials">
            <li><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>

        {state.succeeded ? (
          <div className="contact-form">
            <p role="status">Thanks for reaching out. Your message was sent.</p>
            <button type="button" onClick={reset}>Send another message</button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" autoComplete="name" required />
            </label>

            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <ValidationError prefix="Email" field="email" errors={state.errors} />

            <label>
              Inquiry type
              <select name="inquiryType" defaultValue="" required>
                <option value="" disabled>Select an inquiry type</option>
                <option>Internship opportunity</option>
                <option>Job opportunity</option>
                <option>Project collaboration</option>
                <option>General message</option>
              </select>
            </label>

            <label>
              Company or organization (optional)
              <input name="organization" autoComplete="organization" />
            </label>

            <label>
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me a little about why you're reaching out."
                required
              />
            </label>
            <ValidationError prefix="Message" field="message" errors={state.errors} />

            {state.errors && (
              <p role="alert">
                Your message couldn’t be sent. Please check your details and try again,
                or reach me by email.
              </p>
            )}

            <button type="submit" disabled={state.submitting}>
              {state.submitting ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
