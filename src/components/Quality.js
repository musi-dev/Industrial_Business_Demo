import React, { useEffect, useRef } from 'react';
import '../styles/Quality.css';

const certifications = [
    {
        icon: '🏅',
        code: 'ISO 9001:2015',
        title: 'Quality Management',
        body: 'Certified quality management system ensuring consistent product excellence and customer satisfaction across all operations.',
        color: 'primary',
    },
    {
        icon: '🌿',
        code: 'ISO 14001:2015',
        title: 'Environmental Management',
        body: 'Committed to sustainable manufacturing with rigorous environmental standards and eco-friendly processes.',
        color: 'teal',
    },
    {
        icon: '⚙️',
        code: 'ASTM International',
        title: 'Material Standards',
        body: 'All products comply with ASTM material and dimensional standards for engineering-grade performance.',
        color: 'accent',
    },
    {
        icon: '🔬',
        code: 'BIS Certified',
        title: 'Indian Standards',
        body: 'Bureau of Indian Standards certified, meeting all national quality benchmarks for industrial components.',
        color: 'indigo',
    },
];

const pipeline = [
    { step: '01', title: 'Raw Material Inspection', desc: 'Every incoming material batch is lab-tested for chemical composition, hardness, and dimensional accuracy before acceptance.' },
    { step: '02', title: 'In-Process Monitoring', desc: 'Real-time quality checks at each machining stage using CMM (Coordinate Measuring Machines) and SPC techniques.' },
    { step: '03', title: 'Surface & Finish Testing', desc: 'Surface roughness, coating thickness, and finish quality verified using profilometers and coating gauges.' },
    { step: '04', title: 'Dimensional Verification', desc: 'Final dimensional inspection with tolerances verified to ±0.005 mm using high-precision gauging equipment.' },
    { step: '05', title: 'Load & Performance Testing', desc: 'Batch samples are subjected to load tests, fatigue cycles, and environmental stress to validate service life.' },
    { step: '06', title: 'Dispatch Certification', desc: 'Every shipment is accompanied by a Material Test Report (MTR) and Certificate of Conformance.' },
];

const stats = [
    { value: '99.8%', label: 'On-Time Delivery Rate' },
    { value: '<0.2%', label: 'Defect Rate (PPM)' },
    { value: '25+', label: 'Years Quality Excellence' },
    { value: '100%', label: 'Lot Traceability' },
];

const labs = [
    { name: 'Spectrometer Analysis', icon: '🔭', desc: 'Chemical composition verified to grade' },
    { name: 'Hardness Testing', icon: '💎', desc: 'Rockwell, Brinell & Vickers hardness' },
    { name: 'CMM Inspection', icon: '📐', desc: 'Sub-micron dimensional accuracy' },
    { name: 'Salt Spray Chamber', icon: '🌊', desc: 'Corrosion resistance validation' },
    { name: 'Tensile Testing', icon: '🔩', desc: 'Yield & ultimate tensile strength' },
    { name: 'Metallography Lab', icon: '🔬', desc: 'Microstructure & grain analysis' },
];

export default function Quality({ onNavigate }) {
    const observerRef = useRef(null);

    useEffect(() => {
        const els = document.querySelectorAll('.q-reveal');
        observerRef.current = new IntersectionObserver(
            (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('q-visible'); }),
            { threshold: 0.12 }
        );
        els.forEach(el => observerRef.current.observe(el));
        return () => observerRef.current?.disconnect();
    }, []);

    return (
        <div className="quality-page page-enter">

            {/* ── HERO ── */}
            <section className="page-hero">
                <div className="page-hero-inner">
                    <div className="page-hero-badge">⚙️ &nbsp; Quality Assurance</div>
                    <h1>Built to <span className="accent-word">Last.</span><br />Tested to <span className="accent-word">Prove It.</span></h1>
                    <p>Our zero-compromise quality philosophy ensures every component that leaves our facility meets the highest engineering standards.</p>
                    <nav className="breadcrumb">
                        <span onClick={() => onNavigate('home')}>Home</span>
                        <span className="sep">›</span>
                        <span className="current">Quality</span>
                    </nav>
                </div>
            </section>

            {/* ── STATS BAR ── */}
            <section className="q-stats-bar">
                <div className="container">
                    <div className="q-stats-grid">
                        {stats.map((s, i) => (
                            <div className="q-stat-item q-reveal" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                                <span className="q-stat-value">{s.value}</span>
                                <span className="q-stat-label">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CERTIFICATIONS ── */}
            <section className="q-section">
                <div className="container">
                    <div className="q-section-head text-center q-reveal">
                        <span className="section-tag">Certifications</span>
                        <h2 className="section-title">Globally <span className="highlight">Recognized</span> Standards</h2>
                        <p className="section-sub">Our certifications are not just credentials—they are commitments to every customer who depends on our components.</p>
                    </div>
                    <div className="q-cert-grid">
                        {certifications.map((c, i) => (
                            <div className={`q-cert-card q-cert-${c.color} q-reveal`} key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="q-cert-icon">{c.icon}</div>
                                <div className="q-cert-code">{c.code}</div>
                                <h3 className="q-cert-title">{c.title}</h3>
                                <p className="q-cert-body">{c.body}</p>
                                <div className="q-cert-badge">Certified ✓</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PIPELINE ── */}
            <section className="q-section q-pipeline-section">
                <div className="container">
                    <div className="q-section-head q-reveal">
                        <span className="section-tag">Process</span>
                        <h2 className="section-title">Our <span className="highlight">Quality</span> Pipeline</h2>
                        <p className="section-sub">A six-stage rigorous inspection process that guarantees zero-defect delivery.</p>
                    </div>
                    <div className="q-pipeline">
                        {pipeline.map((p, i) => (
                            <div className="q-pipeline-item q-reveal" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="q-pipeline-step">{p.step}</div>
                                <div className="q-pipeline-connector" />
                                <div className="q-pipeline-content">
                                    <h4>{p.title}</h4>
                                    <p>{p.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── LAB CAPABILITIES ── */}
            <section className="q-section">
                <div className="container">
                    <div className="q-section-head text-center q-reveal">
                        <span className="section-tag">In-House Labs</span>
                        <h2 className="section-title">World-Class <span className="accent-word">Testing</span> Capabilities</h2>
                        <p className="section-sub">Fully equipped in-house laboratories so every test happens under our roof, under our control.</p>
                    </div>
                    <div className="q-lab-grid">
                        {labs.map((l, i) => (
                            <div className="q-lab-card q-reveal" key={i} style={{ animationDelay: `${i * 0.08}s` }}>
                                <span className="q-lab-icon">{l.icon}</span>
                                <h4 className="q-lab-name">{l.name}</h4>
                                <p className="q-lab-desc">{l.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="q-cta-section q-reveal">
                <div className="container">
                    <div className="q-cta-inner">
                        <div className="q-cta-text">
                            <span className="section-tag">Request Documentation</span>
                            <h2 className="section-title">Need a <span className="accent-word">Quality Report</span>?</h2>
                            <p className="section-sub">We provide full Material Test Reports, COCs, and inspection data with every shipment. Contact our quality team for custom documentation requests.</p>
                        </div>
                        <div className="q-cta-actions">
                            <button className="btn-accent" onClick={() => onNavigate('contact')}>Request Quality Docs</button>
                            <button className="btn-outline" onClick={() => onNavigate('products')}>View Products</button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}