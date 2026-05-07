import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact-page page-enter">
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&q=80"
            alt="La Maison dining room"
          />
          <div className="page-hero__overlay" />
        </div>
        <div className="page-hero__content">
          <span className="section-label">Join Us</span>
          <h1 className="page-hero__title">Contact</h1>
        </div>
      </div>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div className="contact-info">
              <span className="section-label">Find Us</span>
              <h2 className="section-title">Come <em>to the table</em></h2>

              <div className="contact-blocks">
                <div className="contact-block">
                  <h4>Address</h4>
                  <p>14 Cobblestone Lane<br />Notting Hill, London<br />W11 3JQ</p>
                </div>
                <div className="contact-block">
                  <h4>Reservations</h4>
                  <p><a href="tel:+442071234567">+44 (0)20 7123 4567</a></p>
                  <p><a href="mailto:reservations@lamaison.co.uk">reservations@lamaison.co.uk</a></p>
                </div>
                <div className="contact-block">
                  <h4>Opening Hours</h4>
                  <p>Tuesday – Saturday</p>
                  <p>Lunch: 12:00 – 14:30</p>
                  <p>Dinner: 18:30 – 22:00 (last seating 21:00)</p>
                  <p className="contact-closed">Closed Sunday & Monday</p>
                </div>
                <div className="contact-block">
                  <h4>Private Dining</h4>
                  <p>We accommodate private events for up to 20 guests. Contact us to discuss bespoke menus and arrangements.</p>
                </div>
              </div>

              {/* Embedded map placeholder */}
              <div className="map-wrap">
                <iframe
                  title="La Maison Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.3065399063994!2d-0.20161!3d51.5085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzMwLjYiTiAwwrAxMicwNS44Ilc!5e0!3m2!1sen!2suk!4v1234567890"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Reservation form */}
            <div className="contact-form-wrap">
              <span className="section-label">Reservations</span>
              <h2 className="section-title">Reserve <em>Your Table</em></h2>

              {submitted ? (
                <div className="form-success">
                  <span className="form-success__icon">✦</span>
                  <h3>Thank you, {form.name.split(' ')[0]}.</h3>
                  <p>
                    Your reservation request for {form.guests} guests on {form.date} at {form.time} has been received.
                    We will confirm within 24 hours.
                  </p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+44 7xxx xxxxxx" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="guests">Number of Guests</label>
                      <select id="guests" name="guests" value={form.guests} onChange={handleChange}>
                        {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">Preferred Date</label>
                      <input id="date" name="date" type="date" required value={form.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="time">Preferred Time</label>
                      <select id="time" name="time" required value={form.time} onChange={handleChange}>
                        <option value="">Select time</option>
                        <optgroup label="Lunch">
                          <option value="12:00">12:00</option>
                          <option value="12:30">12:30</option>
                          <option value="13:00">13:00</option>
                          <option value="13:30">13:30</option>
                        </optgroup>
                        <optgroup label="Dinner">
                          <option value="18:30">18:30</option>
                          <option value="19:00">19:00</option>
                          <option value="19:30">19:30</option>
                          <option value="20:00">20:00</option>
                          <option value="20:30">20:30</option>
                          <option value="21:00">21:00</option>
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="notes">Special Requests or Dietary Requirements</label>
                    <textarea id="notes" name="notes" rows="4" value={form.notes} onChange={handleChange} placeholder="Allergies, celebrations, seating preferences…" />
                  </div>

                  <button type="submit" className="form-submit">
                    Request Reservation
                  </button>
                  <p className="form-note">
                    Reservations are confirmed via email within 24 hours. For same-day bookings, please call us directly.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
