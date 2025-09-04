import { motion } from 'framer-motion'

export default function HeroSlider() {
  return (
    <section className="hero">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hero-content">
        <h1>Private, Elegant Evenings</h1>
        <p>Discreet events, carefully hosted — request an invite or explore upcoming events.</p>
        <div className="hero-ctas">
          <a className="btn" href="/contact">Request Invite</a>
          <a className="btn ghost" href="/events">Explore Events</a>
        </div>
      </motion.div>
    </section>
  )
}
