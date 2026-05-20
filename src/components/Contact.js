import React, { useState, useEffect, useRef } from 'react';
import '../styles/Contact.css';

const officeInfo = [
  {
    icon: '🏭',
    title: 'Manufacturing Plant',
    lines: ['Plot No. 42, SIPCOT Industrial Estate,', 'Salem — 636 401, Tamil Nadu, India'],
    color: 'primary',
  },
  {
    icon: '📞',
    title: 'Phone & WhatsApp',
    lines: ['+91 98765 43210', '+91 94321 56789'],
    color: 'teal',
  },
  {
    icon: '📧',
    title: 'Email',
    lines: ['sales@emarkindustries.com', 'quality@emarkindustries.com'],
    color: 'accent',
  },
  {
    icon: '🕐',
    title: 'Working Hours',
    lines: ['Mon – Sat: 9:00 AM – 6:00 PM IST', 'Enquiries answered within 24 hrs'],
    color: 'indigo',
  },
];

const subjects = [
  'Product Enquiry',
  'Request a Quote',
  'Quality / Certification',
  'Technical Support',
  'Partnership / Dealership',
  'Other',
];

export default function Contact({ onNavigate }) {
  const observerRef = useRef(null);
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '', subject: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const els = document.querySelectorAll('.c-reveal');
    observerRef.current = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('c-visible'); }),
      { threshold: 0.1 }
    );
    els.forEach(el => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <div className="contact-page page-enter">

      {/* ── HERO ── */}
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="page-hero-badge">✉️ &nbsp; Get in Touch</div>
          <h1>Let's <span className="accent-word">Connect</span><br />& Build Together</h1>
          <p>Have a requirement, a question, or a collaboration in mind? Our team is ready to respond within one business day.</p>
          <nav className="breadcrumb">
            <span onClick={() => onNavigate('home')}>Home</span>
            <span className="sep">›</span>
            <span className="current">Contact</span>
          </nav>
        </div>
      </section>

      {/* ── OFFICE INFO CARDS ── */}
      <section className="c-info-section">
        <div className="container">
          <div className="c-info-grid">
            {officeInfo.map((o, i) => (
              <div className={`c-info-card c-card-${o.color} c-reveal`} key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="c-info-icon">{o.icon}</div>
                <h4 className="c-info-title">{o.title}</h4>
                {o.lines.map((l, j) => <p key={j} className="c-info-line">{l}</p>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN FORM + MAP ── */}
      <section className="c-main-section">
        <div className="container">
          <div className="c-main-grid">

            {/* Left: Form */}
            <div className="c-form-wrap c-reveal">
              <span className="section-tag">Send a Message</span>
              <h2 className="section-title" style={{ marginBottom: 8 }}>
                How Can We <span className="highlight">Help You?</span>
              </h2>
              <p className="section-sub" style={{ marginBottom: 36 }}>
                Fill in the form and our team will get back to you promptly.
              </p>

              {submitted ? (
                <div className="c-success-box">
                  <div className="c-success-icon">✅</div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. Our team will contact you within 24 business hours.</p>
                  <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name: '', company: '', email: '', phone: '', subject: '', message: '' }); }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="c-form" onSubmit={handleSubmit} noValidate>
                  <div className="c-form-row">
                    <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                      <label>Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" />
                      {errors.name && <span className="c-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label>Company</label>
                      <input name="company" value={form.company} onChange={handleChange} placeholder="Company / Organisation" />
                    </div>
                  </div>
                  <div className="c-form-row">
                    <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                      <label>Email Address *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" />
                      {errors.email && <span className="c-error">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label>Phone / WhatsApp</label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <select name="subject" value={form.subject} onChange={handleChange}>
                      <option value="">Select a subject…</option>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                    <label>Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} placeholder="Describe your requirement or question in detail…" style={{ height: 130 }} />
                    {errors.message && <span className="c-error">{errors.message}</span>}
                  </div>
                  <button type="submit" className="btn-accent c-submit-btn" disabled={loading}>
                    {loading ? <span className="c-spinner" /> : null}
                    {loading ? 'Sending…' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Map + extras */}
            <div className="c-side-wrap c-reveal" style={{ animationDelay: '0.15s' }}>
              <div className="c-map-box">
                <div className="c-map-placeholder">
                  <div className="c-map-icon">📍</div>
                  <p>Salem, Tamil Nadu, India</p>
                  <span>SIPCOT Industrial Estate</span>
                  <a
                    href="https://maps.google.com?q=SIPCOT+Industrial+Estate+Salem+Tamil+Nadu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline c-map-btn"
                  >
                    Open in Maps ↗
                  </a>
                </div>
              </div>

              <div className="c-quicklinks">
                <h4>Quick Links</h4>
                <button className="c-qlink" onClick={() => onNavigate('products')}>
                  <span>📦</span> Browse Products
                </button>
                <button className="c-qlink" onClick={() => onNavigate('quality')}>
                  <span>🏅</span> Quality Certifications
                </button>
                <button className="c-qlink" onClick={() => onNavigate('about')}>
                  <span>🏭</span> About Emmark
                </button>
              </div>

              <div className="c-wa-cta">
                <div className="c-wa-left">
                  <div className="c-wa-icon">💬</div>
                  <div>
                    <strong>Chat on WhatsApp</strong>
                    <p>Fastest response channel</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/918610766168"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary c-wa-btn"
                >
                  Chat Now
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}