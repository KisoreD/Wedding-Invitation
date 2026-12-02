import { useEffect, useState } from 'react'
import './App.css'
import coupleIllustration from './assets/couple-illustration.png'

const weddingDate = new Date('2027-01-24T07:00:00+05:30')
const venue = '10.903849, 78.698715'
const petals = Array.from({ length: 18 }, (_, i) => ({ id: i, left: `${(i * 37 + 7) % 100}%`, delay: `${(i % 9) * -2.1}s`, duration: `${13 + (i % 7) * 2}s`, size: `${12 + (i % 5) * 5}px`, drift: `${(i % 2 ? 1 : -1) * (25 + (i % 5) * 12)}px` }))

function getTimeLeft() {
  const ms = Math.max(0, weddingDate.getTime() - Date.now())
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms % 86400000) / 3600000),
    minutes: Math.floor((ms % 3600000) / 60000),
    seconds: Math.floor((ms % 60000) / 1000),
  }
}

function Heading({ eyebrow, title }) {
  return <div className="section-heading reveal"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><span className="heading-flourish">✦　❦　✦</span></div>
}

function Event({ kicker, title, time, period, weekday, day, featured, symbol }) {
  return <article className={`event-card reveal ${featured ? 'featured' : ''}`}>
    <span className="event-symbol" aria-hidden="true">{symbol}</span>
    <p className="event-kicker">{kicker}</p><h3>{title}</h3>
    <p className="event-time">{time} <small>{period}</small></p>
    <div className="event-date"><span>{weekday}</span><strong>{day}</strong><span>January</span></div>
    <p className="event-year">2027</p>
    <span className="card-corner corner-one">✧</span><span className="card-corner corner-two">✧</span>
  </article>
}

function App() {
  const [left, setLeft] = useState(getTimeLeft)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const id = setInterval(() => setLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const map = `https://www.google.com/maps?q=${encodeURIComponent(venue)}&output=embed`
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue)}`
  const closeMenu = () => setMenuOpen(false)

  return <div className="invitation">
    <div className="petal-layer" aria-hidden="true">{petals.map(p => <span key={p.id} className="petal" style={{ '--left': p.left, '--delay': p.delay, '--duration': p.duration, '--size': p.size, '--drift': p.drift }} />)}</div>
    <header className="header">
      <a className="monogram" href="#home" onClick={closeMenu}>S <span>&</span> G</a>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>{menuOpen ? '×' : '☰'}</button>
      <nav className={menuOpen ? 'nav-open' : ''}>
        <a href="#home" onClick={closeMenu}>Home</a><a href="#events" onClick={closeMenu}>Events</a><a href="#venue" onClick={closeMenu}>Venue</a><a href="#families" onClick={closeMenu}>Families</a>
      </nav>
      <a className="music" href="#events">✦ <span>Our Day</span></a>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="hero-inner">
          <div className="ornament">❧ ❦ ❧</div>
          <p className="eyebrow hero-eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
          <p className="invitation-label">A celebration of love</p>
          <h1>Goutham <span>&</span> Sindhuja</h1>
          <p className="subtitle">Two hearts, one beautiful journey. Together with our families, we invite you to celebrate our wedding.</p>
          {coupleIllustration && <div className="portrait"><span className="portrait-halo"/><span className="portrait-sparkle sparkle-a">✧</span><span className="portrait-sparkle sparkle-b">✦</span><img src={coupleIllustration} alt="Illustrated bride and groom in traditional South Indian wedding attire"/></div>}
          <p className="hero-date">23 <span>&</span> 24 <small>JANUARY 2027</small></p>
          <a className="gold-button" href="#events">Explore the invitation <span>↓</span></a>
          <div className="ornament lower">✧ ❦ ✧</div>
        </div>
        <div className="side-ornament left">❀</div><div className="side-ornament right">❀</div>
      </section>

      <section className="countdown">
        <div className="countdown-inner reveal"><p className="eyebrow">THE CELEBRATION BEGINS IN</p><h2>Counting down to forever</h2>
          <div className="timer">{Object.entries(left).map(([k, v]) => <div className="time-unit" key={k}><strong>{String(v).padStart(2, '0')}</strong><span>{k}</span></div>)}</div>
          <p className="countdown-note">Every moment brings us closer to our forever.</p>
        </div>
      </section>

      <section className="section" id="events"><Heading eyebrow="SAVE THE DATE" title="Wedding Celebrations"/><div className="events"><Event symbol="❀" kicker="THE FIRST CELEBRATION" title="Engagement Ceremony" time="6:00" period="PM" weekday="Saturday" day="23"/><Event symbol="♕" kicker="THE BIG DAY" title="Wedding Ceremony" time="7:00" period="AM" weekday="Sunday" day="24" featured/></div></section>

      <section className="venue-section" id="venue"><div className="section"><Heading eyebrow="WE WOULD LOVE TO SEE YOU" title="Find Your Way To Us"/><div className="venue reveal"><div className="venue-copy"><span className="venue-icon">⌖</span><p className="eyebrow">JOIN US AT</p><h3>Our Wedding Venue</h3><p className="venue-coordinates">{venue}</p><a className="gold-button" href={directions} target="_blank" rel="noreferrer">Get directions <span>↗</span></a><p className="venue-note">We can't wait to celebrate with you.</p></div><div className="map-frame"><iframe title="Wedding venue map" src={map} loading="lazy"/></div></div></div></section>

      <section className="section" id="families"><Heading eyebrow="TOGETHER WITH OUR LOVED ONES" title="Our Families"/><div className="families"><article className="family-card reveal"><span>✿</span><p className="family-label">WITH LOVE FROM</p><h3>Bride's Family</h3><p>Dhanabal V</p><p>Sujatha D</p></article><article className="family-card reveal"><span>✿</span><p className="family-label">WITH LOVE FROM</p><h3>Groom's Family</h3><p>Kandasamy K.C</p><p>Sharmila K</p></article></div></section>

      <section className="closing"><div className="closing-inner reveal"><div className="ornament">❧ ❦ ❧</div><p className="eyebrow">A NEW CHAPTER BEGINS</p><h2>Your presence is our greatest blessing</h2><p>We look forward to celebrating these special moments with you.</p><h3>Goutham <span>&</span> Sindhuja</h3><div className="closing-date">23 — 24 JANUARY 2027</div><div className="ornament closing-flourish">✧ ❦ ✧</div></div></section>
    </main>
    <footer><span>♥</span> Made with love for Goutham & Sindhuja · 23–24 January 2027</footer>
  </div>
}

export default App
