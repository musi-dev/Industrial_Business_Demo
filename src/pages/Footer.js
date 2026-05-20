import React from 'react';
import '../styles/Footer.css';

const Footer = ({ onNavigate }) => {
    const handleWA = () =>
        window.open('https://wa.me/919495958871?text=Hi%2C+I+am+interested+in+Cast+Nylon+Products');

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand */}
                    <div className="footer-brand">
                        <div className="nav-logo" style={{ marginBottom: 0, cursor: 'pointer' }} onClick={() => onNavigate('home')}>
                            <div className="logo-icon">EM</div>
                            <div className="logo-text">
                                <strong>Emmark Industries</strong>
                                <span>Precision Manufacturing Since 1997</span>
                            </div>
                        </div>
                        <p>
                            Leading manufacturer of Arklon cast nylon components — serving India's steel,
                            textile &amp; engineering sectors with precision-engineered solutions since 1997.
                            Based in Palakkad, Kerala.
                        </p>
                        <div className="footer-social">
                            <button className="social-btn"><i className="fab fa-linkedin-in" /></button>
                            <button className="social-btn"><i className="fab fa-facebook-f" /></button>
                            <button className="social-btn" onClick={handleWA}><i className="fab fa-whatsapp" /></button>
                            <button className="social-btn"><i className="fas fa-envelope" /></button>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        {['home', 'about', 'products', 'industries', 'quality', 'contact'].map(p => (
                            <button key={p} className="footer-link" onClick={() => onNavigate(p)}>
                                <i className="fas fa-chevron-right" style={{ fontSize: 9, opacity: 0.5 }} />
                                {p.charAt(0).toUpperCase() + p.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Products */}
                    <div className="footer-col">
                        <h4>Products</h4>
                        {[
                            'Slipper Pads & Wear Pads',
                            'Pulleys & Sheaves',
                            'Bushes & Tubes',
                            'Arklon Lap Spool',
                            'Comber Spares',
                            'Custom Parts',
                        ].map(name => (
                            <button key={name} className="footer-link" onClick={() => onNavigate('products')}>
                                <i className="fas fa-chevron-right" style={{ fontSize: 9, opacity: 0.5 }} />
                                {name}
                            </button>
                        ))}
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                        <h4>Contact Info</h4>
                        <div className="footer-contact-item">
                            <i className="fas fa-map-marker-alt" />
                            <div>
                                <strong>Factory</strong>
                                A-10 Road, Kanjikode,<br />Palakkad – 678 621, Kerala, India
                            </div>
                        </div>
                        <div className="footer-contact-item">
                            <i className="fas fa-phone-alt" />
                            <div>
                                <strong>Call Us</strong>
                                +91 9495958871<br />+91 0491 2567385
                            </div>
                        </div>
                        <div className="footer-contact-item">
                            <i className="fas fa-envelope" />
                            <div>
                                <strong>Email</strong>
                                sales@emmark.in
                            </div>
                        </div>
                        <div className="footer-gst">
                            <i className="fas fa-file-invoice" /> GST: 32AABFE4312L1ZU
                        </div>
                    </div>
                </div>
            </div>

            {/* Cert strip */}
            <div className="container">
                <div className="footer-cert-strip">
                    <span><i className="fas fa-check-circle" /> GSFC Tested Raw Materials</span>
                    <span><i className="fas fa-check-circle" /> In-House QC Lab</span>
                    <span><i className="fas fa-check-circle" /> 300 T/yr Capacity</span>
                    <span><i className="fas fa-check-circle" /> Pan-India Delivery</span>
                    <span><i className="fas fa-check-circle" /> GST Invoice</span>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                <p>© 2026 Emmark Industries. All Rights Reserved.</p>
                <p className="powered">Powered by <span>Trice Technologies</span></p>
            </div>
        </footer>
    );
};

export default Footer;