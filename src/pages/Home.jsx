import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '../components/ui';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { 
    Scale,
    Shield,
    Users,
    Clock,
    Award,
    ChevronRight,
    Calendar,
    Briefcase,
    FileText,
    Gavel,
    Landmark,
    Phone,
    Mail,
    MapPin
} from 'lucide-react';
import './Home.css';
import homeHeroBg from '../assets/home-hero-bg.jpg';

export default function Home() {
    useDocumentTitle('Home');
    const navigate = useNavigate();

    const features = [
        {
            icon: Scale,
            title: 'Expert Counsel',
            description: 'Qualified advocates with years of experience in Indian law and a deep understanding of legal complexities.'
        },
        {
            icon: Shield,
            title: 'Transparent Process',
            description: 'Clear communication and fair pricing with no hidden surprises. We believe in complete honesty.'
        },
        {
            icon: Users,
            title: 'Client Focused',
            description: 'Your peace of mind is our priority. We fight for your best interests with dedication and compassion.'
        }
    ];

    const stats = [
        { number: '500+', label: 'Cases Won' },
        { number: '15+', label: 'Years Experience' },
        { number: '1000+', label: 'Happy Clients' },
        { number: '50+', label: 'Expert Lawyers' }
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section" style={{ '--hero-bg': `url(${homeHeroBg})` }}>
                <div className="hero-overlay"></div>
                <div className="hero-content container">
                    <div className="hero-badge">
                        <Landmark size={16} />
                        <span>High Court Recognized</span>
                    </div>
                    <h1 className="hero-title">
                        <span className="title-line">Justice Law Chambers</span>
                        <span className="title-sub">Reliable Legal Solutions for <span className="highlight">Individuals</span> & <span className="highlight">Businesses</span></span>
                    </h1>
                    <p className="hero-subtitle">
                        Expert legal counsels with a focus on compliance, transparency, and results.
                        Trust Justice Law Chambers to protect your rights and secure your future.
                    </p>
                    
                    {/* Action Buttons */}
                    <div className="hero-actions">
                        <Link to="/booking" className="action-btn-link">
                            <button className="action-btn action-btn-primary">
                                <div className="btn-icon-wrapper">
                                    <Calendar size={22} />
                                </div>
                                <div className="btn-content">
                                    <span className="btn-label">Book Consultation</span>
                                    <span className="btn-sublabel">Schedule your appointment</span>
                                </div>
                                <ChevronRight size={20} className="btn-arrow" />
                            </button>
                        </Link>
                        
                        <Link to="/services" className="action-btn-link">
                            <button className="action-btn action-btn-secondary">
                                <div className="btn-icon-wrapper secondary">
                                    <Briefcase size={22} />
                                </div>
                                <div className="btn-content">
                                    <span className="btn-label">Our Services</span>
                                    <span className="btn-sublabel">Explore legal services</span>
                                </div>
                                <ChevronRight size={20} className="btn-arrow" />
                            </button>
                        </Link>
                    </div>

                    {/* Quick Contact Bar */}
                    <div className="quick-contact-bar">
                        <a href="tel:+919491995886" className="quick-contact-item">
                            <Phone size={16} />
                            <span>+91 9491995886</span>
                        </a>
                        <span className="contact-divider">|</span>
                        <a href="mailto:justicelawchambers2025@gmail.com" className="quick-contact-item">
                            <Mail size={16} />
                            <span>justics2025@gmail.com</span>
                        </a>
                        <span className="contact-divider">|</span>
                        <div className="quick-contact-item">
                            <MapPin size={16} />
                            <span>Karimnagar, Telangana</span>
                        </div>
                    </div>
                    
                    <div className="hero-stats">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-item">
                                <span className="stat-number">{stat.number}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">
                            <Award size={16} />
                            Why Choose Us
                        </span>
                        <h2 className="section-title">Excellence in Legal Services</h2>
                        <p className="section-description">
                            At Justice Law Chambers, we combine deep legal expertise with a client-first approach.
                            Whether you are navigating complex corporate regulations or seeking personal legal redress,
                            our dedicated team provides clear, actionable advice tailored to your needs.
                        </p>
                    </div>
                    
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-icon">
                                    <feature.icon size={32} />
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="services-preview">
                <div className="container">
                    <div className="section-header light">
                        <span className="section-tag">
                            <FileText size={16} />
                            Our Expertise
                        </span>
                        <h2 className="section-title">Comprehensive Legal Services</h2>
                        <p className="section-description">
                            We offer a wide range of legal services to meet your personal and business needs
                        </p>
                    </div>
                    
                    <div className="services-grid">
                        {[
                            'Corporate Law',
                            'Family Law',
                            'Property Disputes',
                            'Criminal Defense',
                            'Immigration',
                            'Intellectual Property'
                        ].map((service, index) => (
                            <div key={index} className="service-item">
                                <Gavel size={20} className="service-bullet" />
                                <span>{service}</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="services-cta">
                        <Link to="/services" className="view-all-btn">
                            <span>View All Services</span>
                            <ChevronRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Resolve Your Legal Issues?</h2>
                        <p>Schedule a consultation today and take the first step towards a solution. 
                           Our expert team is ready to help you navigate any legal challenge.</p>
                        <Link to="/booking">
                            <button className="cta-main-btn">
                                <Calendar size={20} />
                                Schedule Free Consultation
                                <ChevronRight size={20} />
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
