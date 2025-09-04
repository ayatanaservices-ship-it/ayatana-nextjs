export default function Events() {
  const events = [
    { title: 'Elegant Night — Mumbai', date: '2025-09-20', time: '20:00' },
    { title: 'Sunset Social — Delhi', date: '2025-10-03', time: '17:00' },
  ]
  return (
    <section className="content">
      <h1>Events</h1>
      <div className="event-grid">
        {events.map((e, i) => (
          <article key={i} className="event-card">
            <h3>{e.title}</h3>
            <p>{new Date(e.date).toDateString()} • {e.time}</p>
            <a className="small-btn" href="/contact">Request Invite</a>
          </article>
        ))}
      </div>
    </section>
  )
}
