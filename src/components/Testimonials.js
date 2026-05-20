import React, { useState, useEffect, useRef } from 'react';
import '../styles/Testimonials.css';

// const testimonials = [
//   {
//     name: 'Rajesh Kumar',
//     role: 'Purchase Manager',
//     company: 'Bharat Heavy Electricals Ltd.',
//     location: 'Tiruchy, Tamil Nadu',
//     avatar: 'RK',
//     color: 'primary',
//     rating: 5,
//     text: 'We have been sourcing precision fasteners from Emmark Industries for over 8 years. Their dimensional consistency is exceptional — zero rejections in our last 24 consignments. Their MTR documentation is thorough and saves us immense time in incoming quality checks.',
//   },
//   {
//     name: 'Anitha Subramaniam',
//     role: 'Head of Procurement',
//     company: 'Lakshmi Machine Works',
//     location: 'Coimbatore, Tamil Nadu',
//     avatar: 'AS',
//     color: 'teal',
//     rating: 5,
//     text: 'Emmark's ability to supply custom-spec components with very short lead times has been a game changer for our production line. Their sales team understands engineering requirements, not just order numbers. Highly professional outfit.',
//   },
//   {
//     name: 'Mohammed Farhan',
//     role: 'Plant Engineer',
//     company: 'TVS Motor Company',
//     location: 'Hosur, Tamil Nadu',
//     avatar: 'MF',
//     color: 'accent',
//     rating: 5,
//     text: 'Surface finish and coating quality from Emmark Industries consistently meets our tightest specs. We have tried several vendors but keep coming back to Emmark because their quality-to-price ratio is simply unmatched in the region.',
//   },
//   {
//     name: 'Priya Natarajan',
//     role: 'Senior Buyer',
//     company: 'Ashok Leyland',
//     location: 'Chennai, Tamil Nadu',
//     avatar: 'PN',
//     color: 'indigo',
//     rating: 5,
//     text: 'Reliable, responsive, and technically sound — three words that define our relationship with Emmark. Their on-time delivery rate is impressive. Even during supply chain disruptions they kept our line running. Truly a strategic supplier partner.',
//   },
//   {
//     name: 'Venkatesh Balaji',
//     role: 'Operations Director',
//     company: 'Roots Industries India',
//     location: 'Coimbatore, Tamil Nadu',
//     avatar: 'VB',
//     color: 'coral',
//     rating: 5,
//     text: 'What sets Emmark apart is their after-sales support and willingness to customise. When we needed non-standard tolerances for a new product line, their team collaborated closely with our engineers and delivered within timeline. Exceptional partner.',
//   },
//   {
//     name: 'Deepa Krishnamurthy',
//     role: 'Materials Manager',
//     company: 'Elgi Equipments',
//     location: 'Coimbatore, Tamil Nadu',
//     avatar: 'DK',
//     color: 'primary',
//     rating: 5,
//     text: 'ISO 9001 compliance backed by real in-house lab capabilities. Emmark's quality system is genuinely robust — not just paperwork. Their CoC documents are accepted by all our audit teams without question. Strong recommendation from our materials division.',
//   },
// ];

const ITEMS_PER_VIEW = 3;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const observerRef = useRef(null);
  const maxIndex = testimonials.length - ITEMS_PER_VIEW;

  useEffect(() => {
    const els = document.querySelectorAll('.t-reveal');
    observerRef.current = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('t-visible'); }),
      { threshold: 0.1 }
    );
    els.forEach(el => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(Math.max(0, Math.min(idx, maxIndex)));
      setAnimating(false);
    }, 200);
  };

  const visible = testimonials.slice(active, active + ITEMS_PER_VIEW);

  return (
    <section className="testimonials-section">
      <div className="container">

        {/* Header */}
        <div className="t-header t-reveal">
          <div className="t-header-left">
            <span className="section-tag">Testimonials</span>
            <h2 className="section-title">
              Trusted by <span className="accent-word">Industry Leaders</span>
            </h2>
            <p className="section-sub">
              Real words from the procurement and engineering teams who depend on us every production cycle.
            </p>
          </div>
          <div className="t-header-right">
            <div className="t-aggregate">
              <div className="t-stars">{'★'.repeat(5)}</div>
              <div className="t-score">4.9 / 5</div>
              <div className="t-count">Based on 180+ reviews</div>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className={`t-cards-row ${animating ? 't-cards-fade' : ''}`}>
          {visible.map((t, i) => (
            <div className={`t-card t-card-${t.color} t-reveal`} key={`${active}-${i}`} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="t-card-top">
                <div className={`t-avatar t-avatar-${t.color}`}>{t.avatar}</div>
                <div className="t-meta">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                  <span className="t-company">{t.company}</span>
                </div>
                <div className="t-rating">{'★'.repeat(t.rating)}</div>
              </div>
              <p className="t-text">"{t.text}"</p>
              <div className="t-location">📍 {t.location}</div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="t-nav t-reveal">
          <button
            className="t-nav-btn"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous"
          >
            ←
          </button>
          <div className="t-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                className={`t-dot ${i === active ? 't-dot-active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to ${i + 1}`}
              />
            ))}
          </div>
          <button
            className="t-nav-btn"
            onClick={() => goTo(active + 1)}
            disabled={active >= maxIndex}
            aria-label="Next"
          >
            →
          </button>
        </div>

      </div>
    </section>
  );
}