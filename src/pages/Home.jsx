import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <div className="home page-enter">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85"
            alt="Fine dining table setting"
          />
          <div className="hero__overlay" />
        </div>
        <div className="hero__content">
          <span className="hero__preheader">Est. 2008 · London</span>
          <h1 className="hero__title">
            Where Every <em>Detail</em><br />Tells a Story
          </h1>
          <p className="hero__sub">
            An intimate fine dining experience rooted in seasonal,<br />
            artisan cuisine and warm, unhurried hospitality.
          </p>
          <div className="hero__actions">
            <Link to="/menu" className="btn btn--light">Explore the Menu</Link>
            <Link to="/contact" className="btn btn--outline-light">Reserve a Table</Link>
          </div>
        </div>
        <div className="hero__scroll">
          <span>Scroll</span>
          <div className="hero__scroll-line" />
        </div>
      </section>

      {/* Intro strip */}
      <section className="intro">
        <div className="container">
          <div className="intro__grid">
            <div className="intro__stat">
              <span className="intro__num">16</span>
              <span className="intro__label">Years of Craft</span>
            </div>
            <div className="intro__divider" />
            <div className="intro__stat">
              <span className="intro__num">1</span>
              <span className="intro__label">Michelin Star</span>
            </div>
            <div className="intro__divider" />
            <div className="intro__stat">
              <span className="intro__num">40</span>
              <span className="intro__label">Covers</span>
            </div>
            <div className="intro__divider" />
            <div className="intro__stat">
              <span className="intro__num">100%</span>
              <span className="intro__label">Seasonal Sourcing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="philosophy">
        <div className="container">
          <div className="philosophy__grid">
            <div className="philosophy__image-wrap">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                alt="Chef preparing food"
                className="philosophy__img"
              />
              <div className="philosophy__img-accent" />
            </div>
            <div className="philosophy__text">
              <span className="section-label">Our Philosophy</span>
              <h2 className="section-title">
                Honest ingredients,<br /><em>extraordinary moments</em>
              </h2>
              <p className="philosophy__body">
                Mama's kitchen is one of the best restaurant franchise' in the heart of Addis Ababa, Ethiopia!! Known famously around the world as being the capital's spot to dine, wine and dance the night away, Mama's Kitchen now has 3 branches in Addis: The Baritone Lounge (famous for its fasting Lunch buffet service and sports bar), The Royal Lounge (The best place for live music or deejays every night of the week), and last but not least Mama's Inn (just opened March 2019, boutique style bed and breakfast was the same amazing menu & style!) During the fasting season, our vegetarian lunch buffet is the talk of the town and is reliably available from Mondays till Saturdays. From our welcoming soups to our delicious selection of traditional & International main courses, at Mama's Kitchen your satisfaction is 100% guaranteed!!!
              </p>
              <p className="philosophy__body">
                Our kitchen is a quiet place. No shortcuts. No theatre. Just cooks who care
                deeply about what lands on your plate.
              </p>
              <Link to="/about" className="btn btn--dark">Read Our Story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Menu preview */}
      <section className="menu-preview">
        <div className="container">
          <div className="menu-preview__header">
            <span className="section-label">A Taste</span>
            <h2 className="section-title">From the Kitchen</h2>
          </div>
          <div className="menu-preview__cards">
            {[
              { name: 'Seared Scallops', cat: 'Starters', price: '£26', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80' },
              { name: 'Aged Côte de Boeuf', cat: 'Mains', price: '£68', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80' },
              { name: 'Valrhona Chocolate Délice', cat: 'Desserts', price: '£16', img: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=600&q=80' },
            ].map(item => (
              <div key={item.name} className="menu-card">
                <div className="menu-card__img-wrap">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="menu-card__body">
                  <span className="menu-card__cat">{item.cat}</span>
                  <h3 className="menu-card__name">{item.name}</h3>
                  <span className="menu-card__price">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="menu-preview__cta">
            <Link to="/menu" className="btn btn--dark">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="quote-section">
        <div className="container">
          <blockquote className="quote">
            <p className="quote__text">
              "La Maison is precisely the kind of place London needs more of — intimate,
              soulful, and absolutely delicious."
            </p>
            <cite className="quote__cite">— The Guardian, Restaurant of the Year</cite>
          </blockquote>
        </div>
      </section>
    </div>
  )
}
