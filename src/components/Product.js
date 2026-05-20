import React, { useState } from 'react';
import '../styles/Products.css';

export const PRODUCT_DATA = {
    'slipper-pads': {
        title: 'Arklon Slipper Pads & Wear Pads',
        cat: 'Steel Industry',
        desc: 'Arklon Slipper Pads, Wear Pads, Liners, and Drag Boards are widely used in steel industries where durability and reliability are critical. Manufactured from advanced engineering polyamide, they offer excellent wear resistance, self-lubrication, and zero maintenance requirements — outperforming conventional metallic pads in every measurable way.',
        img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800',
        highlights: ['Zero Maintenance Required', 'Self-Lubricating', 'High Load Capacity', 'Excellent Wear Resistance', 'Corrosion Proof', 'Chemical Resistance', 'No External Lubrication', 'Long Service Life'],
        specTitle: 'Standard Pad Sizes Available',
        specs: [
            ['Size Range', 'Custom – up to 2000 mm L'],
            ['Thickness', '10 mm to 150 mm'],
            ['Width', '50 mm to 600 mm'],
            ['Material Grade', 'PA6-G / Oil-filled PA6-G'],
            ['Max Load', 'Up to 1000 N/cm²'],
            ['Temperature Range', '-40°C to +120°C'],
        ],
    },
    'pulleys': {
        title: 'Arklon Pulleys & Sheaves',
        cat: 'Engineering',
        desc: 'Arklon Pulleys and Sheaves are manufactured using advanced engineering polyamide material, offering a superior alternative to traditional cast iron and steel pulleys. With self-lubrication, noise-free operation, and corrosion resistance, Arklon pulleys deliver 2–3× longer service life and significantly reduced maintenance costs.',
        img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800',
        highlights: ['Noise-Free Operation', 'Self-Lubricating', 'Lightweight', 'Corrosion Resistant', 'Dimensionally Stable', 'Electrically Insulating', 'No Lubrication Required', 'Custom Bore Sizes'],
        specTitle: 'Pulley Size Range',
        specs: [
            ['Diameter Range', '50 mm to 2000+ mm'],
            ['Face Width', 'As per customer drawing'],
            ['Bore', 'As per specification'],
            ['Material', 'Arklon PA6-G Cast Nylon'],
            ['Max RPM', 'As per design requirement'],
            ['Surface', 'Smooth / Grooved / V-Belt'],
        ],
    },
    'bushes': {
        title: 'Arklon Bushes & Tubes',
        cat: 'Engineering',
        desc: 'Arklon Bushes and Tubes are manufactured from advanced engineering polyamide, offering a superior alternative to traditional brass, bronze, and gunmetal. Superior wear resistance, dimensional stability, and self-lubrication properties make them ideal for demanding industrial applications where conventional metals fail prematurely.',
        img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
        highlights: ['Replaces Brass / Bronze / Gunmetal', 'Self-Lubricating', 'Superior Wear Resistance', 'Dimensional Stability', 'Lightweight', 'Chemical Resistant', 'Easy Machinability', 'Custom OD × ID × Length'],
        specTitle: 'Bush & Tube Dimensions',
        specs: [
            ['OD Range', '20 mm to 500+ mm'],
            ['ID Range', 'As per bore requirement'],
            ['Length', 'Up to 1500 mm'],
            ['Material Grade', 'PA6-G / Oil-filled / MoS₂'],
            ['Hardness', '60–70 Shore D'],
            ['Surface Finish', 'CNC Machined'],
        ],
    },
    'lap-spool': {
        title: 'Arklon Lap Spool',
        cat: 'Textile Parts',
        desc: 'Arklon Spools are manufactured using a centrifugal system with advanced monomer casting technology, ensuring direct polymerization at the molten stage for superior stability. Featuring excellent toughness, self-lubrication, and wear resistance, Arklon Spools deliver 2–3 times longer life compared to hylam and other fiber spools.',
        img: 'https://images.unsplash.com/photo-1530982011887-3cc11cc85693?w=800',
        highlights: ['Maintenance Free', 'Inherently Stable', 'Excellent Wear Resistance', 'Good Dimensional Stability', 'Very Good Toughness and Resilience', 'Self-Lubrication', 'Noiseless and Smooth Operations', 'Low Coefficient of Friction'],
        specTitle: 'Lap Spool Specifications by Machine',
        specs: [
            ['RIETER E-32 – UNILAP', '200 mm OD × 180 mm ID × 301 L'],
            ['REITER E-36 – OMEGA LAP', '200 mm OD × 180 mm ID × 301 L'],
            ['LMW LK54 – LH-10', '200 mm OD × 180.2 mm ID × 300.2 L'],
            ['LMW LK 69 S – LH-20', '200 mm OD × 180.2 mm ID × 300.2 L'],
            ['MARZOLI RD 260 – VOUK', '190 mm OD × 170 mm ID × 302 L'],
            ['HARA CHERRY HL-00 – RL', '180 mm OD × 156 mm ID × 300.2 L'],
        ],
    },
};

const ALL_PRODUCTS = [
    { slug: 'slipper-pads', cat: 'steel', data: PRODUCT_DATA['slipper-pads'] },
    { slug: 'pulleys', cat: 'engineering', data: PRODUCT_DATA['pulleys'] },
    { slug: 'bushes', cat: 'engineering', data: PRODUCT_DATA['bushes'] },
    { slug: 'lap-spool', cat: 'textile', data: PRODUCT_DATA['lap-spool'] },
    {
        slug: 'comber', cat: 'textile',
        data: { title: 'Comber Spares', cat: 'Textile Industry', img: 'https://images.unsplash.com/photo-1563191911-e65a05ce2d28?w=600', desc: 'Complete range of comber machine spares for zero-maintenance, noiseless textile spinning operations.' }
    },
    {
        slug: 'custom', cat: 'custom',
        data: { title: 'Custom Engineered Components', cat: 'Custom Parts', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600', desc: 'Any shape, any size, any specification. Our team engineers Arklon components to your exact drawings.' }
    },
];

const FILTERS = [
    { key: 'all', label: 'All Products' },
    { key: 'steel', label: 'Steel Industry' },
    { key: 'textile', label: 'Textile Industry' },
    { key: 'engineering', label: 'Engineering' },
    { key: 'custom', label: 'Custom Parts' },
];

const Product = ({ onProduct, onQuoteOpen, onNavigate }) => {
    const [active, setActive] = useState('all');

    const visible = ALL_PRODUCTS.filter(p => active === 'all' || p.cat === active);

    return (
        <div className="page-enter">
            {/* Hero */}
            <div className="products-page-hero">
                <div className="page-hero-inner">
                    <h1>Our <span className="accent-word">Products</span></h1>
                    <p>Comprehensive range of Arklon cast nylon industrial components</p>
                    <div className="breadcrumb">
                        <span onClick={() => onNavigate('home')}>Home</span>
                        <span className="sep"><i className="fas fa-chevron-right" /></span>
                        <span className="current">Products</span>
                    </div>
                </div>
            </div>

            <section className="products-page-section">
                <div className="container">
                    <div className="products-filter">
                        {FILTERS.map(f => (
                            <button key={f.key} className={`filter-btn${active === f.key ? ' active' : ''}`} onClick={() => setActive(f.key)}>{f.label}</button>
                        ))}
                    </div>
                    <div className="products-page-grid">
                        {visible.map(p => (
                            <div
                                key={p.slug}
                                className="product-card"
                                onClick={() => p.slug === 'custom' ? onQuoteOpen() : onProduct(p.slug)}
                            >
                                <div style={{ overflow: 'hidden' }}>
                                    <img className="product-card-img" src={p.data.img} alt={p.data.title} />
                                </div>
                                <div className="product-card-body">
                                    <div className="product-cat">{p.data.cat}</div>
                                    <h3>{p.data.title}</h3>
                                    <p>{p.data.desc}</p>
                                    <button className="card-btn">{p.slug === 'custom' ? 'Request Quote' : 'View Details'} <i className="fas fa-arrow-right" /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Product;