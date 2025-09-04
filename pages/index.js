import HeroSlider from '../components/HeroSlider'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <HeroSlider />
      <section className="intro">
        <div className="card">
          <h2>About Our Events</h2>
          <p>Elegant, discreet gatherings in premium venues across major cities. Safety and privacy are our top priority.</p>
          <Link href="/about"><a className="link-btn">Learn more</a></Link>
        </div>
        <div className="grid">
          <div className="service-card">
            <h3>Couples Events</h3>
            <p>Curated evenings in 5-star suites with music and hosts.</p>
          </div>
          <div className="service-card">
            <h3>Private Rooms</h3>
            <p>Intimate private rooms with strict privacy rules.</p>
          </div>
          <div className="service-card">
            <h3>Workshops</h3>
            <p>Alternative lifestyle education and community meetups.</p>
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
    </>
  )
}
