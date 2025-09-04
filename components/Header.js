import Link from 'next/link'

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo">
          <Link href="/"><a><strong>Ayatana</strong> Wellness</a></Link>
        </div>
        <nav className="nav">
          <Link href="/"><a>Home</a></Link>
          <Link href="/services"><a>Services</a></Link>
          <Link href="/events"><a>Events</a></Link>
          <Link href="/about"><a>About</a></Link>
          <Link href="/contact"><a>Contact</a></Link>
        </nav>
      </div>
    </header>
  )
}
