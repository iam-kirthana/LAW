import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
    CheckCircle, 
    Calendar, 
    Clock, 
    Mail, 
    User, 
    FileText,
    CalendarPlus,
    ArrowRight,
    Gavel,
    Phone,
    Download,
    Printer
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './BookingConfirmation.css';

export default function BookingConfirmation() {
    useDocumentTitle('Booking Confirmed');
    const location = useLocation();
    const navigate = useNavigate();
    const bookingData = location.state?.bookingData;

    // Redirect to booking if no data
    if (!bookingData) {
        return (
            <div className="booking-confirmation-page">
                <div className="container">
                    <div className="confirmation-card error-card">
                        <div className="confirmation-icon error">
                            <Gavel size={48} />
                        </div>
                        <h2>No Booking Found</h2>
                        <p>It looks like you haven't completed a booking yet.</p>
                        <button 
                            className="confirmation-action-btn primary"
                            onClick={() => navigate('/booking')}
                        >
                            <CalendarPlus size={20} />
                            Book an Appointment
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const { name, email, service, date, time, phone } = bookingData;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="booking-confirmation-page">
            <div className="confirmation-hero">
                <div className="container">
                    <div className="confirmation-content">
                        {/* Success Animation */}
                        <div className="success-animation">
                            <div className="checkmark-circle">
                                <CheckCircle size={80} className="check-icon" />
                            </div>
                            <div className="confetti">
                                <span></span><span></span><span></span>
                                <span></span><span></span><span></span>
                            </div>
                        </div>

                        <div className="court-seal">
                            <Gavel size={32} />
                            <span>Justice Law Chambers</span>
                        </div>

                        <h1 className="gradient-text">Appointment Confirmed!</h1>
                        <p className="confirmation-subtitle">
                            Your legal consultation has been successfully scheduled
                        </p>

                        {/* Booking Details Card */}
                        <div className="booking-details-card">
                            <div className="card-header">
                                <div className="header-left">
                                    <Gavel size={24} className="header-icon" />
                                    <h3>Booking Confirmation</h3>
                                </div>
                                <span className="status-badge confirmed">
                                    <CheckCircle size={14} />
                                    Confirmed
                                </span>
                            </div>

                            <div className="confirmation-number">
                                <span>Reference #:</span>
                                <strong>JLC-{Date.now().toString().slice(-8)}</strong>
                            </div>

                            <div className="details-grid">
                                <div className="detail-item">
                                    <div className="detail-icon-wrapper">
                                        <User size={20} className="detail-icon" />
                                    </div>
                                    <div className="detail-content">
                                        <span className="detail-label">Client Name</span>
                                        <span className="detail-value">{name}</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon-wrapper">
                                        <Mail size={20} className="detail-icon" />
                                    </div>
                                    <div className="detail-content">
                                        <span className="detail-label">Email Address</span>
                                        <span className="detail-value">{email}</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon-wrapper">
                                        <Phone size={20} className="detail-icon" />
                                    </div>
                                    <div className="detail-content">
                                        <span className="detail-label">Phone Number</span>
                                        <span className="detail-value">{phone || 'Not provided'}</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon-wrapper">
                                        <Calendar size={20} className="detail-icon" />
                                    </div>
                                    <div className="detail-content">
                                        <span className="detail-label">Appointment Date</span>
                                        <span className="detail-value">{date}</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon-wrapper">
                                        <Clock size={20} className="detail-icon" />
                                    </div>
                                    <div className="detail-content">
                                        <span className="detail-label">Appointment Time</span>
                                        <span className="detail-value">{time}</span>
                                    </div>
                                </div>

                                <div className="detail-item full-width">
                                    <div className="detail-icon-wrapper">
                                        <FileText size={20} className="detail-icon" />
                                    </div>
                                    <div className="detail-content">
                                        <span className="detail-label">Legal Service</span>
                                        <span className="detail-value service-value">{service}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Email Notification Info */}
                        <div className="email-notification">
                            <div className="email-icon-wrapper">
                                <Mail size={28} />
                            </div>
                            <div className="email-content">
                                <h4>Confirmation Email Sent</h4>
                                <p>
                                    We've sent a detailed confirmation to <strong>{email}</strong> with all your appointment details.
                                    Please check your inbox and spam folder.
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons - Submit Style */}
                        <div className="confirmation-actions">
                            <button 
                                className="confirmation-action-btn primary"
                                onClick={() => navigate('/booking')}
                            >
                                <CalendarPlus size={20} />
                                <span>Book Another Appointment</span>
                                <ArrowRight size={18} />
                            </button>
                            
                            <button 
                                className="confirmation-action-btn secondary"
                                onClick={() => navigate('/services')}
                            >
                                <Gavel size={20} />
                                <span>Explore Services</span>
                                <ArrowRight size={18} />
                            </button>
                        </div>

                        {/* Utility Buttons */}
                        <div className="utility-actions">
                            <button className="utility-btn" onClick={handlePrint}>
                                <Printer size={18} />
                                Print Details
                            </button>
                            <button className="utility-btn">
                                <Download size={18} />
                                Download PDF
                            </button>
                        </div>

                        {/* Important Notes */}
                        <div className="important-notes">
                            <div className="notes-header">
                                <Gavel size={20} />
                                <h4>Important Instructions</h4>
                            </div>
                            <ul>
                                <li>
                                    <span className="note-number">1</span>
                                    Please arrive 15 minutes before your scheduled time
                                </li>
                                <li>
                                    <span className="note-number">2</span>
                                    Bring all relevant legal documents and identification
                                </li>
                                <li>
                                    <span className="note-number">3</span>
                                    Your advocate will contact you 24 hours before the appointment
                                </li>
                                <li>
                                    <span className="note-number">4</span>
                                    For rescheduling, please contact us at least 48 hours in advance
                                </li>
                                <li>
                                    <span className="note-number">5</span>
                                    Consultation fee will be discussed during your first meeting
                                </li>
                            </ul>
                        </div>

                        {/* Contact Support */}
                        <div className="support-section">
                            <p>Need help? Contact our support team</p>
                            <div className="support-buttons">
                                <a href="tel:+919491995886" className="support-btn">
                                    <Phone size={16} />
                                    Call Us
                                </a>
                                <a href="mailto:justics2025@gmail.com" className="support-btn">
                                    <Mail size={16} />
                                    Email Us
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
