import Hero from '../components/Hero'
import Reviews from '../components/Reviews'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Hero />
      <section className="why">
        <div className="why-grid">
          <div className="why-card">
            <img src="/icons/lock.svg" alt="privacy" className="why-icon" />
            <h3>Privacy First</h3>
            <p>Strict privacy rules and no recordings. Your comfort matters.</p>
          </div>
          <div className="why-card">
            <img src="/icons/star.svg" alt="quality" className="why-icon" />
            <h3>Premium Venues</h3>
            <p>We host events in carefully selected premium locations.</p>
          </div>
          <div className="why-card">
            <img src="/icons/handshake.svg" alt="respect" className="why-icon" />
            <h3>Respect & Consent</h3>
            <p>Hosts ensure a respectful, informed environment for all attendees.</p>
          </div>
        </div>
      </section>

      <section className="events-preview">
        <h2>Upcoming Events</h2>
        <div className="event-list">
          <div className="event">
            <h4>Elegant Night — Mumbai</h4>
            <p>Sept 20, 2025 • 8:00 PM — 2:00 AM</p>
            <a className="small-btn" href="/events">RSVP</a>
          </div>
          <div className="event">
            <h4>Sunset Social — Delhi</h4>
            <p>Oct 3, 2025 • 5:00 PM — 11:00 PM</p>
            <a className="small-btn" href="/events">RSVP</a>
          </div>
        </div>
      </section>

      <Reviews />

      <section className="cta-banner">
        <div className="cta-inner">
          <h3>Ready to join an elegant evening?</h3>
          <a className="btn" href="/contact">Request Invite</a>
        </div>
      </section>
    </>
  )
}
