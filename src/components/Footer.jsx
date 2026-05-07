import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <h2 className="footer__logo">Mama's Kitchen</h2>
            <p className="footer__tagline">An intimate table for the senses</p>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Navigate</h4>
            <Link to="/">Home</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/about">Our Story</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Visit Us</h4>
            <p>14 Cobblestone Lane</p>
            <p>Notting Hill, London</p>
            <p>W11 3JQ</p>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Hours</h4>
            <p>Tuesday – Saturday</p>
            <p>Lunch: 12:00 – 14:30</p>
            <p>Dinner: 18:30 – 22:00</p>
            <p style={{ marginTop: '0.5rem', color: 'var(--warm-tan)' }}>Closed Sunday & Monday</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} La Maison. All rights reserved.</p>
          <p>Crafted with care · London</p>
        </div>
      </div>
    </footer>
  )
}
