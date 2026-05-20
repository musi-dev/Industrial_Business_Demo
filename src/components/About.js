import React from 'react';
import '../styles/Abt.css';

const About = ({ onNavigate }) => (
    <div className="page-enter">

        {/* HERO */}
        <div className="about-hero">
            <div className="about-hero-inner">
                <div className="about-hero-badge"><i className="fas fa-industry" /> Est. 1997 · Palakkad, Kerala</div>
                <h1>About <span className="teal">Emmark Industries</span></h1>
                <p>27+ years of engineering excellence in cast nylon manufacturing — trusted by India's leading steel, textile, and engineering industries.</p>
                <div className="breadcrumb" style={{ justifyContent: 'center' }}>
                    <span onClick={() => onNavigate('home')}>Home</span>
                    <span className="sep"><i className="fas fa-chevron-right" /></span>
                    <span className="current">About Us</span>
                </div>
            </div>
        </div>

        {/* WHO WE ARE */}
        <section className="about-whoweare">
            <div className="container">
                <div className="about-grid">
                    <div className="about-img-stack">
                        <div className="about-img-tag">Est. 1997</div>
                        <img className="about-img-main" src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800" alt="Emmark Manufacturing Facility" />
                        <img className="about-img-accent" src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600" alt="Emmark Production" />
                    </div>
                    <div className="about-text">
                        <div className="section-tag">Who We Are</div>
                        <h2>Leading Cast Nylon Components Manufacturer in <span className="teal">India</span></h2>
                        <p>Established in 1997, Emmark Industries has grown to become one of India's most trusted manufacturers of precision-engineered industrial components and textile spinning parts. Headquartered in Palakkad, Kerala, we specialize in the Arklon range of cast nylon products — a superior alternative to conventional brass, bronze, and gunmetal.</p>
                        <p>Our commitment to excellence has earned us partnerships with industry giants including Tata Steel, Jindal Steel, and numerous Fortune 500 companies. With a state-of-the-art manufacturing facility spanning over 10,000 sq. ft., equipped with advanced CNC machinery and an in-house testing laboratory, we deliver uncompromising quality.</p>
                        <p>GSFC-certified raw materials, in-house tooling, and a team with 40+ years of collective expertise ensure that every Arklon component outperforms every metallic alternative — every time.</p>
                        <div className="milestones">
                            {[
                                { stat: '1997', label: 'Founded in Palakkad, Kerala' },
                                { stat: '300+ T', label: 'Annual production capacity' },
                                { stat: '40+', label: 'Years of technical expertise' },
                                { stat: 'Pan India', label: 'Distribution & client network' },
                            ].map(m => (
                                <div key={m.stat} className="milestone"><h4>{m.stat}</h4><p>{m.label}</p></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* STATS */}
        <div className="about-stats-row">
            <div className="about-stats-inner">
                {[
                    { num: '27', sup: '+', label: 'Years of Excellence' },
                    { num: '500', sup: '+', label: 'Major Clients Served' },
                    { num: '300', sup: '+', label: 'Products in Range' },
                    { num: '50', sup: '+', label: 'Skilled Team Members' },
                ].map((s, i) => (
                    <div key={i} className="about-stat">
                        <div className="about-stat-num">{s.num}<sup>{s.sup}</sup></div>
                        <div className="about-stat-label">{s.label}</div>
                    </div>
                ))}
            </div>
        </div>

        {/* FOUNDER */}
        <section className="about-founder">
            <div className="container">
                <div className="founder-grid">
                    <div className="founder-img-wrap">
                        <img className="founder-img" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400" alt="K V Sasidharan – Founder" />
                        <div className="founder-name-card">
                            <strong>K V Sasidharan</strong>
                            <span>Founder · Emmark Industries</span>
                        </div>
                    </div>
                    <div className="founder-quote-wrap">
                        <div className="founder-tag">From the Founder's Desk</div>
                        <h2>A Vision Built on Precision &amp; Trust</h2>
                        <div className="quote-block">
                            <p>"When I founded Emmark Industries in 1997, my vision was simple yet ambitious — to establish a manufacturing company that would set new benchmarks in quality and reliability. Over the past 27 years, we have stayed true to this vision, continuously investing in technology, talent, and processes."</p>
                            <p>"Our success is built on the foundation of trust — trust from our clients, dedication from our team, and an unwavering commitment to delivering excellence. Every component we manufacture carries our promise of precision and durability."</p>
                            <p>"As we look to the future, we remain committed to innovation, sustainability, and exceeding the expectations of industries that depend on our products."</p>
                        </div>
                        <div className="founder-sig">K V Sasidharan<span>Founder &amp; Managing Director, Emmark Industries</span></div>
                    </div>
                </div>
            </div>
        </section>

        {/* VISION & MISSION */}
        <section className="vision-mission">
            <div className="container">
                <div className="section-head text-center">
                    <div className="section-tag">Our Direction</div>
                    <h2 className="section-title">Vision &amp; <span className="highlight">Mission</span></h2>
                    <p className="section-sub">The guiding principles that have shaped Emmark Industries for over two decades.</p>
                </div>
                <div className="vm-grid">
                    <div className="vm-card vision">
                        <div className="vm-card-deco"><i className="fas fa-eye" /></div>
                        <div className="vm-card-icon">🔭</div>
                        <h3>Our Vision</h3>
                        <p>To be the most trusted and preferred manufacturer of precision industrial components in Asia, recognized for our commitment to quality, innovation, and sustainable manufacturing practices.</p>
                        <div className="vm-pills">
                            <span className="vm-pill-white">Pan-Asia Leadership</span>
                            <span className="vm-pill-white">Sustainable Manufacturing</span>
                            <span className="vm-pill-white">Quality First</span>
                        </div>
                    </div>
                    <div className="vm-card mission">
                        <div className="vm-card-deco"><i className="fas fa-rocket" /></div>
                        <div className="vm-card-icon">🎯</div>
                        <h3>Our Mission</h3>
                        <p>To deliver world-class industrial components through continuous improvement, technological advancement, and a dedicated team committed to exceeding customer expectations while maintaining the highest ethical standards.</p>
                        <div className="vm-pills">
                            <span className="vm-pill-teal">Continuous Improvement</span>
                            <span className="vm-pill-teal">Tech Advancement</span>
                            <span className="vm-pill-teal">Ethics &amp; Integrity</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* CORE VALUES */}
        <section className="core-values">
            <div className="container">
                <div className="section-head text-center">
                    <div className="section-tag">Core Values</div>
                    <h2 className="section-title">What Drives <span className="highlight">Everything We Do</span></h2>
                    <p className="section-sub">The principles that define how we work, manufacture, and serve our clients every single day.</p>
                </div>
                <div className="values-grid">
                    {[
                        { icon: 'fa-crosshairs', title: 'Precision', desc: 'Every component machined to tight tolerances, every batch tested and documented before dispatch.' },
                        { icon: 'fa-flask', title: 'Innovation', desc: 'Continuously advancing Arklon formulations and centrifugal casting technology for superior performance.' },
                        { icon: 'fa-handshake', title: 'Reliability', desc: 'On-time delivery, consistent quality, and transparent communication — every order, every time.' },
                        { icon: 'fa-leaf', title: 'Sustainability', desc: 'Nylon components eliminate lubrication waste, reduce energy use, and extend machine service life.' },
                    ].map(v => (
                        <div key={v.title} className="value-card">
                            <div className="value-icon"><i className={`fas ${v.icon}`} style={{ color: 'var(--teal)', fontSize: 22 }} /></div>
                            <h3>{v.title}</h3><p>{v.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* LEADERSHIP */}
        <section className="leadership">
            <div className="container">
                <div className="section-head text-center">
                    <div className="section-tag">Meet Our Experts</div>
                    <h2 className="section-title">Our <span className="highlight">Leadership Team</span></h2>
                    <p className="section-sub">The driving force behind Emmark Industries' success, quality, and continuous innovation.</p>
                </div>
                <div className="team-grid">
                    {[
                        { img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', name: 'Krishna Praveen', role: 'Chief Executive Officer', bio: 'Leading Emmark\'s strategic growth, product innovation, and key industry partnerships across India.' },
                        { img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', name: 'Madhava Prajith', role: 'Director', bio: 'Overseeing manufacturing operations, quality systems, and production capacity expansion.' },
                        { img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', name: 'Ramaprasad', role: 'Director', bio: 'Driving business development, client relationships, and new market penetration strategies.' },
                    ].map(m => (
                        <div key={m.name} className="team-card">
                            <div className="team-img-wrap">
                                <img className="team-img" src={m.img} alt={m.name} />
                                <div className="team-overlay" />
                            </div>
                            <div className="team-info">
                                <h4>{m.name}</h4>
                                <div className="team-role">{m.role}</div>
                                <div className="team-divider" />
                                <p>{m.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Strip */}
                <div className="about-cta-strip">
                    <div>
                        <h3>Ready to Work With Us?</h3>
                        <p>Let's discuss how Arklon components can improve your operations.</p>
                    </div>
                    <div className="about-cta-strip-btns">
                        <button className="btn-ghost-white" onClick={() => onNavigate('contact')}><i className="fas fa-envelope" /> Contact Us</button>
                        <button className="btn-accent" onClick={() => onNavigate('products')}><i className="fas fa-cubes" /> View Products</button>
                    </div>
                </div>
            </div>
        </section>
    </div>
);

export default About;