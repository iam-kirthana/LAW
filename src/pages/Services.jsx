import { Link } from 'react-router-dom';
import { Button } from '../components/ui';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Briefcase, FileText, Users, Shield, Lightbulb, Home, Landmark, ShoppingCart, PenTool, ArrowRight } from 'lucide-react';
import './Services.css';

const servicesData = [
    {
        title: "Corporate Law",
        description: "Company incorporation, compliance, mergers & acquisitions, and contract drafting.",
        icon: Briefcase,
        color: "#4285F4"
    },
    {
        title: "Civil Litigation",
        description: "Property disputes, recovery suits, and consumer protection cases.",
        icon: FileText,
        color: "#EA4335"
    },
    {
        title: "Family Law",
        description: "Divorce proceedings, child custody, alimony, and inheritance matters.",
        icon: Users,
        color: "#9C27B0"
    },
    {
        title: "Criminal Defense",
        description: "Representation in bail matters, trials, and appeals.",
        icon: Shield,
        color: "#FF5722"
    },
    {
        title: "Intellectual Property",
        description: "Trademark registration, copyright infringement, and patent filing.",
        icon: Lightbulb,
        color: "#FFC107"
    },
    {
        title: "Real Estate",
        description: "Property verification, sale deeds, and landlord-tenant disputes.",
        icon: Home,
        color: "#4CAF50"
    },
    {
        title: "Constitutional Law",
        description: "Writ petitions, fundamental rights protection, and constitutional challenges.",
        icon: Landmark,
        color: "#2196F3"
    },
    {
        title: "Consumer Litigation",
        description: "Medical negligence, consumer fraud, and unfair trade practices cases.",
        icon: ShoppingCart,
        color: "#FF9800"
    },
    {
        title: "Contract Litigation",
        description: "Breach of contract, specific performance, and commercial agreements.",
        icon: PenTool,
        color: "#607D8B"
    }
];

export default function Services() {
    useDocumentTitle('Our Services');
    return (
        <div className="services-page">
            {/* Hero Section */}
            <div className="services-hero">
                <div className="container">
                    <h1 className="gradient-text">Our Legal Services</h1>
                    <p className="services-subtitle">
                        Comprehensive legal solutions tailored to your specific requirements. 
                        Our expert team is ready to help you navigate any legal challenge.
                    </p>
                </div>
            </div>

            <div className="container">
                <section className="services-grid">
                    {servicesData.map((service, index) => (
                        <div 
                            key={index} 
                            className="service-card"
                            style={{ '--service-color': service.color }}
                        >
                            <div className="service-icon-wrapper">
                                <service.icon size={32} className="service-icon" />
                            </div>
                            <div className="service-content">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                            <Link to="/booking" className="service-btn-link">
                                <button className="service-btn">
                                    <span>Book Now</span>
                                    <ArrowRight size={16} />
                                </button>
                            </Link>
                        </div>
                    ))}
                </section>

                {/* CTA Section */}
                <section className="services-cta-section">
                    <div className="cta-box">
                        <h2>Need Legal Assistance?</h2>
                        <p>Schedule a free consultation with our expert legal team today.</p>
                        <Link to="/booking">
                            <Button variant="primary" className="services-cta-btn">
                                Schedule Consultation
                                <ArrowRight size={18} />
                            </Button>
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
