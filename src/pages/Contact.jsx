import React, { useState, useEffect } from 'react';
import { contactService } from '../services/contact.service';
import { Button, Input, TextArea, StatusMessage } from '../components/ui';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle, AtSign, User, MessageSquare } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './Contact.css';

export default function Contact() {
    useDocumentTitle('Contact Us');
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        // Clear error when user types
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched({ ...touched, [name]: true });
        validateField(name, form[name]);
    };

    const validateField = (name, value) => {
        let error = '';
        switch (name) {
            case 'name':
                if (!value.trim()) error = 'Name is required';
                else if (value.trim().length < 2) error = 'Name must be at least 2 characters';
                break;
            case 'email':
                if (!value.trim()) error = 'Email is required';
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Please enter a valid email address';
                break;
            case 'message':
                if (!value.trim()) error = 'Message is required';
                else if (value.trim().length < 10) error = 'Message must be at least 10 characters';
                break;
            default:
                break;
        }
        setErrors(prev => ({ ...prev, [name]: error }));
        return !error;
    };

    const isFormValid = () => {
        return form.name.trim().length >= 2 && 
               /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && 
               form.message.trim().length >= 10;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validate all fields
        const nameValid = validateField('name', form.name);
        const emailValid = validateField('email', form.email);
        const messageValid = validateField('message', form.message);
        
        if (!nameValid || !emailValid || !messageValid) {
            setTouched({ name: true, email: true, message: true });
            return;
        }

        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            await contactService.submitForm(form);
            setStatus({ type: 'success', message: 'Message sent successfully! We will get back to you soon.' });
            setSubmitted(true);
            setForm({ name: '', email: '', phone: '', message: '' });
            setTouched({});
            setErrors({});
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus({ type: 'error', message: `An error occurred: ${error.message}` });
        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: 'Visit Us',
            lines: ['Flat No: 202, 1st floor, Sai Enclave', 'Beside Chemist Bhawan, Jyothinagar', 'Karimnagar, Telangana, India-505001']
        },
        {
            icon: Phone,
            title: 'Call Us',
            lines: ['+91 9491995886', 'Mon - Fri, 9:00 AM - 8:00 PM']
        },
        {
            icon: Mail,
            title: 'Email Us',
            lines: ['justics2025@gmail.com', 'We reply within 24 hours']
        },
        {
            icon: Clock,
            title: 'Working Hours',
            lines: ['Monday - Friday: 9AM - 8PM', 'Saturday: 10AM - 4PM', 'Sunday: Closed']
        }
    ];

    if (submitted) {
        return (
            <div className="contact-page">
                <div className="container">
                    <div className="contact-success">
                        <div className="success-icon">
                            <CheckCircle size={64} />
                        </div>
                        <h2>Thank You!</h2>
                        <p className="success-message">
                            Your message has been sent successfully. Our team will review your inquiry 
                            and get back to you within 24 hours.
                        </p>
                        <div className="success-details">
                            <p><strong>What happens next?</strong></p>
                            <ul>
                                <li>Our team will review your message</li>
                                <li>An advocate specializing in your area will be assigned</li>
                                <li>You'll receive a response within 24 hours</li>
                                <li>We may schedule a follow-up call if needed</li>
                            </ul>
                        </div>
                        <Button 
                            variant="primary" 
                            onClick={() => {
                                setSubmitted(false);
                                setStatus({ type: '', message: '' });
                            }}
                        >
                            Send Another Message
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <div className="contact-hero">
                <div className="container">
                    <h1 className="gradient-text">Get in Touch</h1>
                    <p className="contact-subtitle">
                        Have a legal question? We're here to help. Reach out to us and our team 
                        will get back to you as soon as possible.
                    </p>
                </div>
            </div>

            <div className="container">
                <div className="contact-grid">
                    {/* Contact Info Cards */}
                    <div className="contact-info">
                        <h3 className="section-title">Contact Information</h3>
                        <div className="info-cards">
                            {contactInfo.map((info, index) => (
                                <div key={index} className="info-card">
                                    <div className="info-icon">
                                        <info.icon size={24} />
                                    </div>
                                    <div className="info-content">
                                        <h4>{info.title}</h4>
                                        {info.lines.map((line, i) => (
                                            <p key={i} className={i === 0 ? 'highlight' : ''}>{line}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-wrapper">
                        <div className="contact-form-container">
                            <h3 className="form-title">
                                <Send size={24} />
                                Send us a Message
                            </h3>
                            
                            <StatusMessage type={status.type} message={status.message} />

                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">
                                            <User size={16} className="field-icon" />
                                            Your Name <span className="required">*</span>
                                        </label>
                                        <div className="input-with-icon">
                                            <User size={18} className="input-icon" />
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                placeholder="John Doe"
                                                className={`form-input with-icon ${touched.name && errors.name ? 'error' : ''} ${touched.name && form.name && !errors.name ? 'valid' : ''}`}
                                            />
                                        </div>
                                        {touched.name && errors.name && (
                                            <span className="error-message">
                                                <AlertCircle size={14} />
                                                {errors.name}
                                            </span>
                                        )}
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="email">
                                            <AtSign size={16} className="field-icon" />
                                            Email Address <span className="required">*</span>
                                        </label>
                                        <div className="input-with-icon">
                                            <Mail size={18} className="input-icon" />
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                placeholder="john@example.com"
                                                className={`form-input with-icon ${touched.email && errors.email ? 'error' : ''} ${touched.email && form.email && !errors.email ? 'valid' : ''}`}
                                            />
                                        </div>
                                        {touched.email && errors.email && (
                                            <span className="error-message">
                                                <AlertCircle size={14} />
                                                {errors.email}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">
                                        <Phone size={16} className="field-icon" />
                                        Phone Number
                                    </label>
                                    <div className="input-with-icon">
                                        <Phone size={18} className="input-icon" />
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="+91 98765 43210"
                                            className="form-input with-icon"
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">
                                        <MessageSquare size={16} className="field-icon" />
                                        Your Message <span className="required">*</span>
                                    </label>
                                    <div className="textarea-with-icon">
                                        <MessageSquare size={18} className="textarea-icon" />
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder="Please describe your legal concern in detail..."
                                            rows="5"
                                            className={`form-input with-icon ${touched.message && errors.message ? 'error' : ''} ${touched.message && form.message && !errors.message ? 'valid' : ''}`}
                                        />
                                    </div>
                                    {touched.message && errors.message && (
                                        <span className="error-message">
                                            <AlertCircle size={14} />
                                            {errors.message}
                                        </span>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    fullWidth
                                    loading={loading}
                                    disabled={!isFormValid()}
                                    className={`submit-btn ${!isFormValid() ? 'disabled' : ''}`}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner"></span>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={18} />
                                            Send Message
                                        </>
                                    )}
                                </Button>
                                
                                {!isFormValid() && (
                                    <p className="form-hint">
                                        Please fill in all required fields to enable the submit button
                                    </p>
                                )}
                            </form>
                        </div>
                    </div>
                </div>

                {/* Map Section */}
                <div className="map-section">
                    <h3 className="section-title">Find Us</h3>
                    <div className="map-container">
                        <iframe
                            title="Justice Law Chambers Location"
                            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d489.09169276690153!2d79.12038080798804!3d18.446100635030966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1770384738509!5m2!1sen!2sin"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
