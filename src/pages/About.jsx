import './About.css'

export default function About() {
  const team = [
    {
      name: 'Henri Marceau',
      role: 'Head Chef & Founder',
      bio: 'Trained in Lyon and refined in the kitchens of Paris, Henri returned to London in 2008 with a singular vision: to cook food that feels like coming home.',
      img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80',
    },
    {
      name: 'Clara Ashworth',
      role: 'Pastry Chef',
      bio: 'Clara brings architectural precision to the sweeter side of the menu. Her desserts are a study in restraint and surprise.',
      img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    },
    {
      name: 'James Okafor',
      role: 'Sommelier',
      bio: 'James curates a cellar that champions small producers and natural methods, finding wines that amplify — never overpower — what is on the plate.',
      img: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=600&q=80',
    },
  ]

  return (
    <div className="about-page page-enter">
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80"
            alt="The dining room"
          />
          <div className="page-hero__overlay" />
        </div>
        <div className="page-hero__content">
          <span className="section-label">Since 2008</span>
          <h1 className="page-hero__title">Our Story</h1>
        </div>
      </div>

      {/* Story */}
      <section className="story">
        <div className="container">
          <div className="story__grid">
            <div className="story__text">
              <span className="section-label">How It Began</span>
              <h2 className="section-title">A table built on <em>trust</em></h2>
              <p>
                La Maison opened on a quiet Tuesday in March 2008, with forty covers and a
                team of five. Henri Marceau had spent fifteen years in Michelin-starred
                kitchens across France, learning not just technique, but restraint. He came
                home to Notting Hill not to dazzle, but to nourish.
              </p>
              <p>
                The name — La Maison, simply "the house" — was deliberate. This was never
                meant to be a spectacle. It was meant to be a place where you could exhale.
              </p>
              <p>
                Sixteen years later, little has changed. The same cobblestone lane. The same
                handwritten menus. The same insistence that nothing on the plate should be
                there unless it belongs. The Michelin star arrived in 2014, quietly. We left
                it off the sign.
              </p>
            </div>
            <div className="story__images">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80"
                alt="Beautifully plated dish"
                className="story__img story__img--main"
              />
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=400&q=80"
                alt="Chef at work"
                className="story__img story__img--accent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values">
        <div className="container">
          <div className="values__header">
            <span className="section-label">What We Believe</span>
          </div>
          <div className="values__grid">
            {[
              { icon: '✦', title: 'Seasonality', body: 'The menu is written by the land and sea, not by us. We follow what is best, not what is expected.' },
              { icon: '◈', title: 'Provenance', body: 'Every ingredient has a name, a face, a story. We buy from farmers and fishermen we know personally.' },
              { icon: '○', title: 'Quietude', body: 'We believe the most profound dining happens in a room where the food speaks and everything else listens.' },
              { icon: '△', title: 'Craft', body: 'Nothing here is rushed. Stocks take three days. Pastry is made fresh each morning. We earn every plate.' },
            ].map(v => (
              <div key={v.title} className="value-card">
                <span className="value-card__icon">{v.icon}</span>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__body">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team">
        <div className="container">
          <div className="team__header">
            <span className="section-label">The People</span>
            <h2 className="section-title">The <em>Faces</em> Behind the Food</h2>
          </div>
          <div className="team__grid">
            {team.map(member => (
              <div key={member.name} className="team-card">
                <div className="team-card__img-wrap">
                  <img src={member.img} alt={member.name} />
                </div>
                <div className="team-card__body">
                  <h3 className="team-card__name">{member.name}</h3>
                  <span className="team-card__role">{member.role}</span>
                  <p className="team-card__bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
