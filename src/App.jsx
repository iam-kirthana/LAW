import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Booking from './pages/Booking';
import BookingConfirmation from './pages/BookingConfirmation';
import Contact from './pages/Contact';
import './index.css';

const Privacy = () => (
    <div className="container" style={{ padding: '4rem 1rem' }}>
        <h1>Privacy Policy</h1>
        <p>At Justice Law Chambers, we take your privacy seriously. This policy outlines how we collect, use, and protect your personal information...</p>
    </div>
);

const Terms = () => (
    <div className="container" style={{ padding: '4rem 1rem' }}>
        <h1>Terms & Conditions</h1>
        <p>By using our services, you agree to these terms and conditions. Please read them carefully...</p>
    </div>
);

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/booking" element={<Booking />} />
                    <Route path="/booking-confirmation" element={<BookingConfirmation />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/terms" element={<Terms />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
