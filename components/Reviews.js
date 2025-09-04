import { motion } from "framer-motion"
import Image from "next/image"

export default function Reviews() {
  const reviews = [
    { name: "R.K., Mumbai", text: "Discreet, elegant, and wonderfully hosted. Felt safe and respected throughout.", img: "/reviews/client1.png" },
    { name: "A & S, Delhi", text: "A tasteful, respectful community. Great hosts and beautiful venues.", img: "/reviews/client2.png" },
    { name: "P.N., Hyderabad", text: "Professional hosts, premium venues, and complete privacy. Truly unmatched.", img: "/reviews/client3.png" },
  ]

  return (
    <section className="reviews">
      <h2 className="title">What Our Clients Say</h2>
      <div className="review-grid">
        {reviews.map((r, i) => (
          <motion.div key={i} className="review-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i*0.15 }}>
            <div className="avatar-wrap">
              <Image src={r.img} alt={r.name} width={84} height={84} className="avatar" />
            </div>
            <p className="quote">“{r.text}”</p>
            <p className="author">— {r.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
