import { useRef, useState } from 'react'
import Icon from './Icon'
import { email } from '../data/siteData'
import useScrollReveal from '../hooks/useScrollReveal'

export default function Contact() {
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState({ type: '', message: '' })
  const startedAt = useRef(Date.now())
  const reveal = useScrollReveal('fade-up')

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)
    data.set('_form_started_at', String(startedAt.current))

    setSending(true)
    setNotice({ type: 'loading', message: 'Loading' })
    try {
      const response = await fetch('/forms/contact.php', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Your message could not be submitted.')
      form.reset()
      startedAt.current = Date.now()
      setNotice({ type: 'success', message: result.message || 'Your message has been sent. Thank you!' })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Your message could not be submitted.'
      setNotice({ type: 'error', message: `${message} Please try again or email me directly.` })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="section contact">
      <div {...reveal} className={`wrap contact-content ${reveal.className}`}>
        <h2 className="section-heading">Contact</h2>
        <div className="grid gap-y-12 desktop:grid-cols-3 desktop:gap-x-6 desktop:gap-y-0">
        <address className="contact-info not-italic desktop:col-span-1">
          {[
            ['geo-alt', 'Location', 'Bulacan, Philippines'],
            ['envelope', 'Email', email, `mailto:${email}`],
            ['phone', 'Call', '(+63) 962 071 7060', 'tel:+639620717060'],
          ].map(([icon, label, value, href]) => (
            <div key={label} className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eef7ff] text-xl text-wine"><Icon name={icon} /></span>
              <div>
                <h3 className="text-[22px] font-semibold text-slate">{label}:</h3>
                <p className="text-sm text-[#728394]">{href ? <a href={href}>{value}</a> : value}</p>
              </div>
            </div>
          ))}
        </address>
        <div className="desktop:col-span-2 desktop:mt-0">
          <form onSubmit={submit} action="/forms/contact.php" method="post" className="php-email-form">
            <fieldset disabled={sending} className="m-0 border-0 p-0">
              <div className="grid gap-x-6 md:grid-cols-2">
                <label><span className="sr-only">Your name</span><input className="field" placeholder="Your Name" name="name" autoComplete="name" maxLength="200" required /></label>
                <label><span className="sr-only">Your email</span><input className="field" type="email" placeholder="Your Email" name="email" autoComplete="email" maxLength="254" required /></label>
                <label className="md:col-span-2"><span className="sr-only">Subject</span><input className="field" placeholder="Subject" name="subject" maxLength="200" required /></label>
                <label className="md:col-span-2"><span className="sr-only">Message</span><textarea className="field" placeholder="Message" name="message" rows="5" maxLength="10000" required /></label>
              </div>
              <div className="form-trap" aria-hidden="true">
                <label>Leave this field empty<input name="_leave_blank" tabIndex="-1" autoComplete="off" /></label>
              </div>
              <div className="my-3 min-h-0 text-center">
                {notice.type === 'loading' && <p className="form-loading" role="status" aria-live="polite">{notice.message}</p>}
                {notice.message && notice.type !== 'loading' && (
                  <p role={notice.type === 'error' ? 'alert' : 'status'} aria-live="polite" className={`form-notice ${notice.type === 'error' ? 'form-error' : ''}`}>
                    {notice.message}
                  </p>
                )}
              </div>
              <div className="text-center">
                <button className="action disabled:opacity-60" type="submit">
                  {sending ? 'Sending…' : 'Send Message'}
                </button>
              </div>
            </fieldset>
          </form>
        </div>
        </div>
      </div>
    </section>
  )
}
