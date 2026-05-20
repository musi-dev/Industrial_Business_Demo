import React, { useState, useEffect } from 'react';
import { useTheme } from '../Theme/ThemeContext';
import '../styles/Navbar.css';

const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products' },
    { id: 'industries', label: 'Industries' },
    { id: 'quality', label: 'Quality' },
    { id: 'contact', label: 'Contact' },
];

const Navbar = ({ activePage, onNavigate, onQuoteOpen }) => {
    const { isDark, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => { setMenuOpen(false); }, [activePage]);

    const handleWA = () =>
        window.open('https://wa.me/918610766168?text=Hi%2C+I+am+interested+in+Cast+Nylon+Products');

    return (
        <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="nav-inner">
                {/* Logo */}
                <div className="nav-logo" onClick={() => onNavigate('home')}>
                    <div className="logo-icon">EM</div>
                    <div className="logo-text">
                        <strong>Emmark Industries</strong>
                        <span>Precision Manufacturing Since 1997</span>
                    </div>
                </div>

                {/* Desktop links */}
                <div className="nav-links">
                    {NAV_ITEMS.map(({ id, label }) => (
                        <button
                            key={id}
                            className={`nav-link${activePage === id ? ' active' : ''}`}
                            onClick={() => onNavigate(id)}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Desktop actions */}
                <div className="nav-actions">
                    <button className="theme-toggle" onClick={toggleTheme} title={isDark ? 'Switch to Light' : 'Switch to Dark'}>
                        {isDark ? '☀️' : '🌙'}
                    </button>
                    <button className="nav-wa-btn" onClick={handleWA}>
                        <i className="fab fa-whatsapp" /> WhatsApp
                    </button>
                    <button className="nav-quote-btn" onClick={onQuoteOpen}>
                        Get Quote
                    </button>
                </div>

                {/* Hamburger */}
                <button
                    className={`hamburger${menuOpen ? ' open' : ''}`}
                    onClick={() => setMenuOpen(v => !v)}
                    aria-label="Toggle menu"
                >
                    <span /><span /><span />
                </button>
            </div>

            {/* Mobile menu */}
            <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
                {NAV_ITEMS.map(({ id, label }) => (
                    <button
                        key={id}
                        className={`nav-link${activePage === id ? ' active' : ''}`}
                        onClick={() => onNavigate(id)}
                    >
                        {label}
                    </button>
                ))}
                <div className="nav-actions">
                    <button className="theme-toggle" onClick={toggleTheme}>
                        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
                    </button>
                    <button className="nav-wa-btn" onClick={handleWA}>
                        <i className="fab fa-whatsapp" /> WhatsApp
                    </button>
                    <button className="nav-quote-btn" onClick={onQuoteOpen}>
                        Get Quote
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;