import { useState } from 'react'
import { menuCategories, tagColors } from '../data/menu.js'
import './Menu.css'

export default function Menu() {
  const [active, setActive] = useState(menuCategories[0].id)
  const category = menuCategories.find(c => c.id === active)

  return (
    <div className="menu-page page-enter">
      {/* Page header */}
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1400&q=80"
            alt="Restaurant ambiance"
          />
          <div className="page-hero__overlay" />
        </div>
        <div className="page-hero__content">
          <span className="section-label">Seasonal · Artisan</span>
          <h1 className="page-hero__title">The Menu</h1>
          <p className="page-hero__sub">
            Our menu changes with the seasons, guided by what is finest each week.
          </p>
        </div>
      </div>

      {/* Note */}
      <div className="menu-note">
        <div className="container">
          <p>
            All dishes are prepared à la minute. Please inform us of any dietary requirements
            or allergies. A discretionary 12.5% service charge will be added.
          </p>
        </div>
      </div>

      {/* Category tabs */}
      <div className="menu-tabs">
        <div className="container">
          <div className="menu-tabs__inner">
            {menuCategories.map(cat => (
              <button
                key={cat.id}
                className={`menu-tab ${active === cat.id ? 'menu-tab--active' : ''}`}
                onClick={() => setActive(cat.id)}
              >
                <span className="menu-tab__sub">{cat.subtitle}</span>
                <span className="menu-tab__name">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Items */}
      <section className="menu-items">
        <div className="container">
          <div className="ornament">✦</div>

          <div className="menu-items__grid">
            {category.items.map((item, i) => (
              <div key={item.id} className="menu-item" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="menu-item__top">
                  <div className="menu-item__info">
                    <h3 className="menu-item__name">{item.name}</h3>
                    {item.tags.length > 0 && (
                      <div className="menu-item__tags">
                        {item.tags.map(tag => (
                          <span
                            key={tag}
                            className="menu-item__tag"
                            style={{
                              background: tagColors[tag]?.bg || '#6B4B2A',
                              color: tagColors[tag]?.text || '#FAF7F2',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="menu-item__price">£{item.price}</span>
                </div>
                <p className="menu-item__desc">{item.description}</p>
                <div className="menu-item__rule" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tasting note */}
      <section className="tasting-note">
        <div className="container">
          <div className="tasting-note__inner">
            <span className="section-label">Chef's Table</span>
            <h2 className="section-title">Tasting <em>Menu</em></h2>
            <p>
              For the full La Maison experience, we offer a 7-course chef's tasting menu,
              available Wednesday through Saturday evenings. Optional wine pairing curated
              by our sommelier.
            </p>
            <div className="tasting-note__prices">
              <div className="tasting-price">
                <span className="tasting-price__amount">£95</span>
                <span className="tasting-price__label">Per person</span>
              </div>
              <div className="tasting-price">
                <span className="tasting-price__amount">£155</span>
                <span className="tasting-price__label">With wine pairing</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
