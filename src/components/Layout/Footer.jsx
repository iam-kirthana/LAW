import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui';
import { Scale, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowUp, ExternalLink } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: Facebook, label: 'Facebook', url: '#', color: '#1877F2' },
        { icon: Twitter, label: 'Twitter', url: '#', color: '#1DA1F2' },
        { icon: Linkedin, label: 'LinkedIn', url: '#', color: '#0A66C2' },
        { icon: Instagram, label: 'Instagram', url: '#', color: '#E4405F' }
    ];

    const quickLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/services', label: 'Our Services' },
        { path: '/booking', label: 'Book Appointment' },
        { path: '/contact', label: 'Contact Us' }
    ];

    const serviceLinks = [
        { path: '/services', label: 'Corporate Law' },
        { path: '/services', label: 'Family Law' },
        { path: '/services', label: 'Property Disputes' },
        { path: '/services', label: 'Criminal Defense' },
        { path: '/services', label: 'Immigration Law' }
    ];

    return (
        <footer className="footer">
            {/* Main Footer */}
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        {/* Brand Section */}
                        <div className="footer-brand">
                            <Link to="/" className="footer-logo">
                                <div className="footer-logo-icon">
                                    <Scale size={24} />
                                </div>
                                <div className="footer-logo-text">
                                    <span className="logo-main">JUSTICE</span>
                                    <span className="logo-sub">LAW CHAMBERS</span>
                                </div>
                            </Link>
                            <p className="footer-tagline">Every Client Matters.</p>
                            <p className="footer-description">
                                Providing exceptional legal services with integrity, dedication, and a commitment to justice for all our clients.
                            </p>
                            
                            {/* Social Buttons */}
                            <div className="social-buttons">
                                {socialLinks.map((social, index) => (
                                    <button
                                        key={index}
                                        className="social-btn"
                                        style={{ '--social-color': social.color }}
                                        onClick={() => window.open(social.url, '_blank')}
                                        aria-label={social.label}
                                    >
                                        <social.icon size={20} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-section">
                            <h4 className="footer-title">Quick Links</h4>
                            <ul className="footer-links">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path} className="footer-link-btn">
                                            <span className="link-arrow">→</span>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div className="footer-section">
                            <h4 className="footer-title">Our Services</h4>
                            <ul className="footer-links">
                                {serviceLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path} className="footer-link-btn">
                                            <span className="link-arrow">→</span>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="footer-section">
                            <h4 className="footer-title">Contact Us</h4>
                            <div className="contact-list">
                                <a 
                                    href="mailto:justicelawchambers2025@gmail.com"
                                    className="contact-btn"
                                >
                                    <div className="contact-btn-icon email-icon">
                                        <Mail size={18} />
                                    </div>
                                    <div className="contact-btn-content">
                                        <span className="contact-btn-label">Email</span>
                                        <span className="contact-btn-value">justicelawchambers2025@gmail.com</span>
                                    </div>
                                </a>
                                
                                <a 
                                    href="tel:+919491995886"
                                    className="contact-btn"
                                >
                                    <div className="contact-btn-icon phone-icon">
                                        <Phone size={18} />
                                    </div>
                                    <div className="contact-btn-content">
                                        <span className="contact-btn-label">Phone</span>
                                        <span className="contact-btn-value">+91 9491995886</span>
                                    </div>
                                </a>
                                
                                <div className="contact-address">
                                    <div className="contact-btn-icon address-icon">
                                        <MapPin size={18} />
                                    </div>
                                    <div className="contact-btn-content">
                                        <span className="contact-btn-label">Address</span>
                                        <span className="contact-btn-value">
                                            Flat No: 202, 1st floor, Sai Enclave, Beside Chemist Bhawan, 
                                            Jyothinagar, Karimnagar, Telangana, India-505001
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Button */}
                            <Link to="/booking" className="footer-cta-btn">
                                <Button variant="primary" fullWidth>
                                    Book Appointment
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p className="copyright">
                            &copy; {currentYear} Justice Law Chambers. All rights reserved.
                        </p>
                        
                        <div className="legal-buttons">
                            <Link to="/privacy" className="legal-btn">Privacy Policy</Link>
                            <span className="divider">|</span>
                            <Link to="/terms" className="legal-btn">Terms & Conditions</Link>
                        </div>
                        
                        <button 
                            className="scroll-top-btn" 
                            onClick={scrollToTop}
                            aria-label="Scroll to top"
                        >
                            <ArrowUp size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
