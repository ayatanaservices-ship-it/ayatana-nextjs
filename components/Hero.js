import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="hero">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hero-content">
        <h1>Private, Elegant Evenings</h1>
        <p>Discreet gatherings in premium venues — safety, consent, and comfort guaranteed.</p>
        <div className="hero-ctas">
          <a className="btn" href="/contact">Request Invite</a>
          <a className="btn ghost" href="/events">Explore Events</a>
        </div>
      </motion.div>
    </section>
  )
}
