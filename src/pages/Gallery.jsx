import { useState } from 'react'
import { galleryImages } from '../data/menu.js'
import './Gallery.css'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  const close = () => setLightbox(null)
  const prev = () => setLightbox(i => (i - 1 + galleryImages.length) % galleryImages.length)
  const next = () => setLightbox(i => (i + 1) % galleryImages.length)

  return (
    <div className="gallery-page page-enter">
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&q=80"
            alt="Restaurant interior"
          />
          <div className="page-hero__overlay" />
        </div>
        <div className="page-hero__content">
          <span className="section-label">Through the Lens</span>
          <h1 className="page-hero__title">Gallery</h1>
        </div>
      </div>

      <section className="gallery-grid-section">
        <div className="container">
          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <button
                key={img.id}
                className="gallery-item"
                onClick={() => setLightbox(i)}
                aria-label={`View ${img.alt}`}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <div className="gallery-item__overlay">
                  <span className="gallery-item__caption">{img.caption}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox" onClick={close}>
          <button className="lightbox__close" onClick={close} aria-label="Close">✕</button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={e => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >‹</button>
          <div className="lightbox__img-wrap" onClick={e => e.stopPropagation()}>
            <img
              src={galleryImages[lightbox].src.replace('w=800', 'w=1200')}
              alt={galleryImages[lightbox].alt}
            />
            <p className="lightbox__caption">{galleryImages[lightbox].caption}</p>
          </div>
          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={e => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >›</button>
        </div>
      )}
    </div>
  )
}
