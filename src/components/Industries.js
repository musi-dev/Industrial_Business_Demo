import React from 'react';
import '../styles/Industries.css';

const industries = [
    {
        id: 'steel',
        tag: 'Steel Industry',
        icon: '🏭',
        title: 'Arklon in Steel Plants',
        titleHighlight: 'Steel Plants',
        body1: "Emmark's Arklon slipper pads, wear pads, liners, and drag boards are widely trusted by India's leading steel manufacturers. In environments of extreme load, heat, and abrasion — Arklon outperforms every alternative.",
        body2: 'Key applications include continuous casting machine guides, rolling mill pads, conveyor wear plates, and crane rail pads — all maintenance-free and self-lubricating.',
        chips: ['Slipper Pads', 'Wear Pads', 'Liners', 'Drag Boards', 'CCM Guides'],
        imgUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800',
        reverse: false,
    },
    {
        id: 'textile',
        tag: 'Textile Industry',
        icon: '🧵',
        title: 'Arklon in Textile Mills',
        titleHighlight: 'Textile Mills',
        body1: 'From lap spools to comber spares, Emmark supplies the complete range of Arklon textile spinning components. Compatible with all major OEMs — Rieter, LMW, Marzoli, Hara Cherry — and available in all standard dimensions.',
        body2: 'Arklon spools last 2–3× longer than hylam alternatives, dramatically reducing downtime and component replacement costs in high-speed spinning operations.',
        chips: ['Lap Spools', 'Comber Spares', 'Sliver Lap', 'Ring Frames'],
        imgUrl: 'https://images.unsplash.com/photo-1563191911-e65a05ce2d28?w=800',
        reverse: true,
    },
    {
        id: 'engineering',
        tag: 'Engineering Industry',
        icon: '⚙️',
        title: 'Arklon in Engineering',
        titleHighlight: 'Engineering',
        body1: 'Pulleys, sheaves, bushes, tubes, and custom-engineered parts for general engineering applications. Arklon components replace gunmetal, brass, and bronze wherever corrosion, lubrication, or noise is a concern.',
        body2: 'Custom machining to exact drawings ensures perfect fit and function in any application — from small bushings to large diameter pulleys over 1,000mm.',
        chips: ['Pulleys', 'Sheaves', 'Bushes', 'Tubes', 'Custom Parts'],
        imgUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        reverse: false,
    },
];

const stats = [
    { icon: '🏗️', value: '50+', label: 'Steel Plants Served' },
    { icon: '🏭', value: '200+', label: 'Textile Mills Supplied' },
    { icon: '⚙️', value: '150+', label: 'Engineering Clients' },
    { icon: '🌍', value: 'Pan India', label: 'Distribution Network' },
];

export default function Industries({ onNavigate }) {
    return (
        <div className="industries-page">
            {/* HERO */}
            <section className="ind-hero page-hero">
                <div className="page-hero-inner">
                    <div className="page-hero-badge">
                        <span>🏭</span> Industrial Solutions
                    </div>
                    <h1>Industries <span className="accent-word">We Serve</span></h1>
                    <p>Arklon cast nylon components powering steel, textile, and engineering industries across India.</p>
                    <nav className="breadcrumb">
                        <span onClick={() => onNavigate('home')}>Home</span>
                        <span className="sep">›</span>
                        <span className="current">Industries</span>
                    </nav>
                </div>
            </section>

            {/* STATS ROW */}
            <section className="ind-stats">
                <div className="container">
                    <div className="ind-stats-grid">
                        {stats.map((s, i) => (
                            <div className="ind-stat-card" key={i}>
                                <div className="ind-stat-icon">{s.icon}</div>
                                <div className="ind-stat-value">{s.value}</div>
                                <div className="ind-stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* INDUSTRY SECTIONS */}
            <section className="ind-sections">
                <div className="container">
                    {industries.map((ind, idx) => (
                        <div className={`ind-block ${ind.reverse ? 'reverse' : ''}`} key={ind.id}>
                            <div className="ind-block-img">
                                <img src={ind.imgUrl} alt={ind.title} />
                                <div className="ind-block-tag">{ind.tag}</div>
                            </div>
                            <div className="ind-block-text">
                                <div className="section-tag">{ind.tag}</div>
                                <h2 className="section-title">
                                    Arklon in <span className="highlight">{ind.titleHighlight}</span>
                                </h2>
                                <p>{ind.body1}</p>
                                <p>{ind.body2}</p>
                                <div className="ind-chips">
                                    {ind.chips.map(c => (
                                        <span className="chip" key={c}>{c}</span>
                                    ))}
                                </div>
                                <button
                                    className="btn-primary"
                                    onClick={() => onNavigate('contact')}
                                >
                                    Enquire Now <span>→</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA BANNER */}
            <section className="ind-cta">
                <div className="container">
                    <div className="ind-cta-inner">
                        <div className="ind-cta-text">
                            <h2>Don't See Your Industry?</h2>
                            <p>We engineer custom Arklon solutions for any industrial application. Talk to our technical team.</p>
                        </div>
                        <div className="ind-cta-btns">
                            <button className="btn-accent" onClick={() => onNavigate('contact')}>
                                📞 Contact Us
                            </button>
                            <button className="btn-ghost-white" onClick={() => onNavigate('products')}>
                                View All Products
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}