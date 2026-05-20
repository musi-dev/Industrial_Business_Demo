import React, { useState, useEffect, useRef } from 'react';
import '../styles/Home.css';
import img1 from "../assets/img.jpg"
import nylon from "../assets/ab.jpg"
import img2 from "../assets/img1.jpg"
import img3 from "../assets/img3.jpg"
import img4 from "../assets/img4.jpg"
import img5 from "../assets/img5.jpg"
import img6 from "../assets/img6.jpg"
import img7 from "../assets/img5.jpg"
import img8 from "../assets/img6.jpg"
import img9 from "../assets/img.jpg"


const SLIDES = [
    {
        cls: 'slide-1',
        badge: '🏆 Leading Manufacturer Since 1997',
        title: <>Leading Cast Nylon<br />Manufacturer <span className="gold">Since 1997</span></>,
        sub: 'Supplying precision-engineered Arklon cast nylon components to steel, textile, and engineering industries across India.',
        actions: [
            { label: 'Explore Products', icon: 'fa-cubes', page: 'products' },
            { label: 'Get a Quote', icon: 'fa-paper-plane', quote: true },
        ],
    },
    {
        cls: 'slide-2',
        badge: '⚙️ Advanced Engineering Polyamide',
        title: <>Arklon — <span className="gold">Superior</span><br />to Brass & Bronze</>,
        sub: 'Self-lubricating, wear-resistant, and 2–3× longer life. Arklon outperforms conventional metallic components in demanding environments.',
        actions: [
            { label: 'Learn More', icon: 'fa-info-circle', page: 'about' },
            { label: 'View Products', icon: 'fa-arrow-right', page: 'products' },
        ],
    },
    {
        cls: 'slide-3',
        badge: '🌍 Serving Industries Worldwide',
        title: <>300 Ton <span className="gold">Annual</span><br />Production Capacity</>,
        sub: 'State-of-the-art facility in Palakkad, Kerala with in-house tool room, precision machining, and GSFC-tested raw materials.',
        actions: [
            { label: 'Our Quality', icon: 'fa-certificate', page: 'quality' },
            { label: 'Find Us', icon: 'fa-map-marker-alt', page: 'contact' },
        ],
    },
];

const PRODUCTS = [
    {
        slug: 'slipper-pads',
        cat: 'Steel Industry',
        title: 'Arklon Slipper Pads & Wear Pads',
        img: img1,
        desc: 'High-load capacity pads offering excellent wear resistance and self-lubrication for continuous industrial operations.'
    },

    {
        slug: 'pulleys',
        cat: 'Engineering',
        title: 'Arklon Pulleys & Sheaves',
        img: img3,
        desc: 'Largest cast nylon pulley manufacturer in India. Superior alternative to metallic pulleys with noise-free operation.'
    },

    {
        slug: 'bushes',
        cat: 'Engineering',
        title: 'Arklon Bushes & Tubes',
        img: img2,
        desc: 'Precision-engineered bushes and tubes replacing traditional brass/bronze components with superior wear resistance.'
    },

    {
        slug: 'gears',
        cat: 'Industrial Components',
        title: 'Arklon Cast Nylon Gears',
        img: img4,
        desc: 'Heavy-duty cast nylon gears designed for smooth transmission, reduced noise, and long service life in industrial machinery.'
    },

    {
        slug: 'rollers',
        cat: 'Textile Industry',
        title: 'Arklon Rollers & Conveyor Rollers',
        img: img5,
        desc: 'Lightweight and durable rollers with excellent abrasion resistance for conveyor and textile applications.'
    },

    {
        slug: 'liners',
        cat: 'Mining & Cement',
        title: 'Arklon Wear Liners',
        img: img6,
        desc: 'Impact-resistant cast nylon liners providing superior protection against wear, corrosion, and material buildup.'
    },

    {
        slug: 'guide-blocks',
        cat: 'Engineering',
        title: 'Arklon Guide Blocks & Chain Guides',
        img: img7,
        desc: 'Precision-machined guide blocks ensuring smooth chain movement, low friction, and high durability.'
    },

    {
        slug: 'spacers',
        cat: 'Industrial Components',
        title: 'Arklon Spacers & Washers',
        img: img8,
        desc: 'High-strength nylon spacers and washers offering excellent insulation, corrosion resistance, and dimensional stability.'
    },
    {
        slug: 'sprockets',
        cat: 'Steel Industry',
        title: 'Arklon Cast Nylon Sprockets',
        img: img9,
        desc: 'Durable cast nylon sprockets engineered for silent operation, reduced wear, and efficient power transmission in conveyor systems.'
    },
];

const WHY_CARDS = [
    { cls: 'green', icon: 'fa-oil-can', title: 'Self-Lubrication', desc: 'Arklon\'s molecular structure provides inherent lubrication — eliminating grease, oil, and maintenance downtime completely.' },
    { cls: 'blue', icon: 'fa-shield-alt', title: 'Superior Wear Resistance', desc: 'Outlasts conventional materials by 2–3× in real-world tests. Lower friction means longer component life.' },
    { cls: 'orange', icon: 'fa-ruler-combined', title: 'Custom Sizes Available', desc: 'Tailored manufacturing to your exact dimensional requirements. No standard-size limitations.' },
    { cls: 'purple', icon: 'fa-user-tie', title: '40+ Years of Expertise', desc: 'Our technical team brings four decades of hands-on experience in cast nylon engineering.' },
    { cls: 'teal', icon: 'fa-balance-scale', title: 'Lightweight Design', desc: 'Significantly lighter than metal alternatives, reducing machine load and energy consumption.' },
    { cls: 'red', icon: 'fa-dollar-sign', title: 'Cost-Effective', desc: 'Lower total cost of ownership — longer service life, zero maintenance costs, reduced downtime.' },
];

const Home = ({ onNavigate, onProduct, onQuoteOpen }) => {
    const [slideIdx, setSlideIdx] = useState(0);
    const [whyIdx, setWhyIdx] = useState(0);
    const [formState, setFormState] = useState({ name: '', phone: '', company: '', product: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const whyTrackRef = useRef(null);

    // Auto-slide
    useEffect(() => {
        const t = setInterval(() => setSlideIdx(i => (i + 1) % SLIDES.length), 5000);
        return () => clearInterval(t);
    }, []);

    // Auto-why
    useEffect(() => {
        const t = setInterval(() => setWhyIdx(i => (i + 1) % 3), 3500);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        if (whyTrackRef.current) {
            whyTrackRef.current.style.transform = `translateX(-${whyIdx * 320}px)`;
        }
    }, [whyIdx]);

    const handleSubmit = () => {
        setSubmitting(true);
        setTimeout(() => { setSubmitting(false); setSubmitted(true); setTimeout(() => setSubmitted(false), 3200); }, 1600);
    };

    const handleWA = () => window.open('https://wa.me/918610766168?text=Hi%2C+I+am+interested+in+Cast+Nylon+Products');

    return (
        <div className="page-enter">
            {/* ── HERO SLIDER ── */}
            <section className="home-hero">
                <div className="slider-wrap">
                    {SLIDES.map((s, i) => (
                        <div key={i} className={`slide ${s.cls}${slideIdx === i ? ' active' : ''}`}>
                            <div className="slide-bg" />
                            <div className="slide-overlay" />
                            <div className="slide-content">
                                <div className="slide-badge">{s.badge}</div>
                                <h1 className="slide-title">{s.title}</h1>
                                <p className="slide-sub">{s.sub}</p>
                                <div className="slide-btns">
                                    {s.actions.map((a, ai) => (
                                        a.quote
                                            ? <button key={ai} className="btn-accent" onClick={onQuoteOpen}><i className={`fas ${a.icon}`} /> {a.label}</button>
                                            : <button key={ai} className={ai === 0 ? 'btn-accent' : 'btn-ghost-white'} onClick={() => onNavigate(a.page)}><i className={`fas ${a.icon}`} /> {a.label}</button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    {/* Dots */}
                    <div className="slider-dots">
                        {SLIDES.map((_, i) => (
                            <button key={i} className={`dot${slideIdx === i ? ' active' : ''}`} onClick={() => setSlideIdx(i)} />
                        ))}
                    </div>
                    {/* Arrows */}
                    <div className="slider-arrows">
                        <button className="arrow-btn" onClick={() => setSlideIdx(i => (i - 1 + SLIDES.length) % SLIDES.length)}><i className="fas fa-chevron-up" /></button>
                        <button className="arrow-btn" onClick={() => setSlideIdx(i => (i + 1) % SLIDES.length)}><i className="fas fa-chevron-down" /></button>
                    </div>
                </div>
            </section>

            {/* ── STATS BAR ── */}
            <div className="stats-bar">
                <div className="stats-inner">
                    {[
                        { icon: 'fa-calendar-alt', num: '27', suf: '+', label: 'Years of Excellence' },
                        { icon: 'fa-boxes', num: '500', suf: '+', label: 'Products Delivered' },
                        { icon: 'fa-industry', num: '300', suf: 'T', label: 'Annual Capacity' },
                        { icon: 'fa-shield-alt', num: '100', suf: '%', label: 'Quality Assured' },
                    ].map((s, i) => (
                        <div key={i} className="stat-item">
                            <div className="stat-icon"><i className={`fas ${s.icon}`} /></div>
                            <div className="stat-num">{s.num}<span>{s.suf}</span></div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── BRAND BANNER ── */}
            <section className="brand-banner">
                <div className="container">
                    <div className="brand-grid">
                        <div className="brand-img-wrap">
                            <img className="brand-img" src={nylon} alt="Emmark Manufacturing" />
                            <div className="brand-badge">27+<small>Years of Trust</small></div>
                        </div>
                        <div className="brand-text">
                            <div className="section-tag">About Emmark</div>
                            <h2>India's Premier <em>Cast Nylon</em> Component Manufacturer</h2>
                            <p>Established in 1997, Emmark Industries has emerged as a premier manufacturer of cast nylon industrial components. Headquartered in Palakkad, Kerala, we specialize in Arklon products — a superior alternative to brass, bronze, and gunmetal.</p>
                            <p>With a state-of-the-art 300-ton annual capacity facility, in-house testing laboratory, and 40+ years of combined technical expertise, we serve India's most demanding industries.</p>
                            <div className="brand-chips">
                                {['Steel Industry', 'Textile Industry', 'Engineering', 'GSFC Tested', 'Custom Sizes'].map(c => (
                                    <span key={c} className="chip"><i className="fas fa-check" /> {c}</span>
                                ))}
                            </div>
                            <button className="btn-primary" onClick={() => onNavigate('about')}><i className="fas fa-arrow-right" /> Know More About Us</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PRODUCTS ── */}
            <section className="products-section">
                <div className="container">
                    <div className="section-head text-center" style={{ marginBottom: 48 }}>
                        <div className="section-tag">Our Products</div>
                        <h2 className="section-title">Arklon Cast Nylon <span className="highlight">Industrial Solutions</span></h2>
                        <p className="section-sub">High-performance components engineered for durability, precision, and self-lubrication across all major industries.</p>
                    </div>
                    <div className="products-grid">
                        {PRODUCTS.map(p => (
                            <div key={p.slug} className="product-card" onClick={() => p.slug === 'custom' || p.slug === 'comber' ? onNavigate('products') : onProduct(p.slug)}>
                                <div style={{ overflow: 'hidden' }}>
                                    <img className="product-card-img" src={p.img} alt={p.title} />
                                </div>
                                <div className="product-card-body">
                                    <div className="product-cat">{p.cat}</div>
                                    <h3>{p.title}</h3>
                                    <p>{p.desc}</p>
                                    <button className="card-btn">View Details <i className="fas fa-arrow-right" /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center" style={{ marginTop: 44 }}>
                        <button className="btn-primary" onClick={() => onNavigate('products')}><i className="fas fa-cubes" /> View All Products</button>
                    </div>
                </div>
            </section>

            {/* ── INDUSTRIES ── */}
            <section className="industries-section">
                <div className="container">
                    <div className="section-head text-center" style={{ marginBottom: 48 }}>
                        <div className="section-tag">Industries We Serve</div>
                        <h2 className="section-title">Built for <span className="highlight">Every Demanding Industry</span></h2>
                        <p className="section-sub">Arklon components meet the most stringent requirements across three major industrial sectors.</p>
                    </div>
                    <div className="industries-grid">
                        {[
                            { icon: 'fa-industry', title: 'Steel Industry', desc: 'Slipper pads, wear pads, liners, and drag boards specifically designed for steel plant environments — handling heavy loads with zero lubrication requirements.' },
                            { icon: 'fa-cog', title: 'Textile Industry', desc: 'Lap spools, comber spares, and spinning accessories for leading OEMs like Rieter, LMW, Marzoli, and Hara Cherry. Zero maintenance, noiseless performance.' },
                            { icon: 'fa-tools', title: 'Engineering Industry', desc: 'Custom pulleys, sheaves, bushes, and precision components for general engineering applications where metallic alternatives fall short.' },
                        ].map((ind, i) => (
                            <div key={i} className="industry-card">
                                <div className="industry-icon"><i className={`fas ${ind.icon}`} /></div>
                                <h3>{ind.title}</h3>
                                <p>{ind.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHY EMMARK ── */}
            <section className="why-section">
                <div className="container">
                    <div className="section-head text-center" style={{ marginBottom: 44 }}>
                        <div className="section-tag">Why Choose Emmark</div>
                        <h2 className="section-title">6 Reasons Industry Leaders <span className="highlight">Trust Arklon</span></h2>
                        <p className="section-sub">Engineered advantages that deliver measurable results in your operations.</p>
                    </div>
                    <div className="why-track-wrap">
                        <div className="why-track" ref={whyTrackRef}>
                            {WHY_CARDS.map((c, i) => (
                                <div key={i} className="why-card">
                                    <div className={`why-icon ${c.cls}`}><i className={`fas ${c.icon}`} /></div>
                                    <h3>{c.title}</h3>
                                    <p>{c.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="why-nav">
                        {[0, 1, 2].map(i => (
                            <button key={i} className={`why-dot${whyIdx === i ? ' active' : ''}`} onClick={() => setWhyIdx(i)} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── ENQUIRY ── */}
            <section className="enquiry-section">
                <div className="container">
                    <div className="enquiry-grid">
                        <div className="enquiry-left">
                            <div className="section-tag" style={{ color: 'rgba(240,192,64,0.9)' }}>Quick Enquiry</div>
                            <h2>Tell Us What You Need — We'll Deliver</h2>
                            <p>Whether you need standard products or fully custom-engineered solutions, our team responds within 24 hours with specifications and pricing.</p>
                            {['Response within 24 hours', 'Custom sizes available on request', 'Free technical consultation', 'Pan-India shipping', 'GST invoice provided'].map(f => (
                                <div key={f} className="enquiry-feature"><i className="fas fa-check-circle" /> {f}</div>
                            ))}
                            <div style={{ marginTop: 28 }}>
                                <button className="btn-ghost-white" onClick={handleWA}><i className="fab fa-whatsapp" /> Chat on WhatsApp</button>
                            </div>
                        </div>
                        <div>
                            <div className="enquiry-form-card">
                                <h3>Quick Enquiry</h3>
                                <div className="form-group"><label>Your Name *</label><input type="text" placeholder="Enter your full name" value={formState.name} onChange={e => setFormState(s => ({ ...s, name: e.target.value }))} /></div>
                                <div className="form-group"><label>Phone Number *</label><input type="tel" placeholder="+91 XXXXX XXXXX" value={formState.phone} onChange={e => setFormState(s => ({ ...s, phone: e.target.value }))} /></div>
                                <div className="form-group"><label>Company Name</label><input type="text" placeholder="Your company / organization" value={formState.company} onChange={e => setFormState(s => ({ ...s, company: e.target.value }))} /></div>
                                <div className="form-group">
                                    <label>Product Interest *</label>
                                    <select value={formState.product} onChange={e => setFormState(s => ({ ...s, product: e.target.value }))}>
                                        <option value="">Select a product category</option>
                                        {['Arklon Slipper Pads & Wear Pads', 'Arklon Pulleys & Sheaves', 'Arklon Bushes & Tubes', 'Arklon Lap Spool', 'Comber Spares', 'Custom Engineered Parts'].map(o => <option key={o}>{o}</option>)}
                                    </select>
                                </div>
                                <div className="form-group"><label>Message</label><textarea placeholder="Describe your requirement, specifications, or quantity..." value={formState.message} onChange={e => setFormState(s => ({ ...s, message: e.target.value }))} /></div>
                                <button
                                    className={`submit-btn${submitted ? ' success' : ''}`}
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                >
                                    {submitting ? <><i className="fas fa-spinner fa-spin" /> Sending...</> : submitted ? <><i className="fas fa-check" /> Sent!</> : <>Send Enquiry <i className="fas fa-paper-plane" /></>}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;