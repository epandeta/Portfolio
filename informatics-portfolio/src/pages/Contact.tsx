import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact: React.FC = () => {
    return (
        <div className="contact-page">
            <div className="container">
                <ContactForm />
            </div>
        </div>
    );
};

export default Contact;
