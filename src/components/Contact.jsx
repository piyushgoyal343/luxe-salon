import React, { useState } from 'react';
import styles from './Contact.module.css';
import { Phone, Mail, Clock, MapPin, Send } from 'lucide-react';

export default function Contact({ data, servicesData }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    service: ''
  });

  if (!data) return null;
  const { title, subtitle, description, phone, email, hours, map_url } = data;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { name, phone: clientPhone, date, time, service } = formData;
    
    // Construct WhatsApp message content
    const message = `Hello Luxe Salon,\n\nI would like to book an appointment with the following details:\n` +
      `• Name: ${name}\n` +
      `• Phone: ${clientPhone}\n` +
      `• Date: ${date}\n` +
      `• Time: ${time}\n` +
      `• Service: ${service}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919876543210?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className={`section-padding ${styles.contact}`}>
      <div className={`container ${styles.container}`}>
        {/* Left Column - Booking Form */}
        <div className={styles.formColumn}>
          <span className={styles.subtitle}>{subtitle?.val1 || 'BOOK AN APPOINTMENT'}</span>
          <h2 className={styles.title}>{title?.val1 || 'Get In Touch'}</h2>
          <p className={styles.desc}>
            {description?.val1 || 'Ready to look and feel beautiful? Fill out the booking request form, and our coordinator will confirm your session via WhatsApp.'}
          </p>

          <form onSubmit={handleFormSubmit} className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.label}>Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Jane Doe" 
                  className={styles.input} 
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="phone" className={styles.label}>Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  required 
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. +91 98765 43210" 
                  className={styles.input} 
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="date" className={styles.label}>Preferred Date</label>
                <input 
                  type="date" 
                  id="date" 
                  name="date" 
                  required 
                  value={formData.date}
                  onChange={handleInputChange}
                  className={styles.input} 
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="time" className={styles.label}>Preferred Time</label>
                <input 
                  type="time" 
                  id="time" 
                  name="time" 
                  required 
                  value={formData.time}
                  onChange={handleInputChange}
                  className={styles.input} 
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="service" className={styles.label}>Select Service</label>
              <select 
                id="service" 
                name="service" 
                required 
                value={formData.service}
                onChange={handleInputChange}
                className={styles.select}
              >
                <option value="" disabled>Choose a service...</option>
                {servicesData && servicesData.map((svc) => (
                  <option key={svc.id} value={svc.val1}>{svc.val1}</option>
                ))}
                <option value="Other / Multiple">Other / Multiple Services</option>
              </select>
            </div>

            <button type="submit" className={styles.submitBtn}>
              <span>SEND BOOKING VIA WHATSAPP</span>
              <Send size={14} />
            </button>
          </form>
        </div>

        {/* Right Column - Contact Info & Maps */}
        <div className={styles.infoColumn}>
          <div className={styles.infoCard}>
            <h3 className={styles.infoTitle}>Contact Details</h3>
            
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <Phone size={18} className={styles.infoIcon} />
                <div>
                  <h4 className={styles.infoLabel}>Call Us</h4>
                  <a href={`tel:${phone?.val1.replace(/\s+/g, '')}`} className={styles.infoLink}>{phone?.val1}</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <Mail size={18} className={styles.infoIcon} />
                <div>
                  <h4 className={styles.infoLabel}>Email Us</h4>
                  <a href={`mailto:${email?.val1}`} className={styles.infoLink}>{email?.val1}</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <Clock size={18} className={styles.infoIcon} />
                <div>
                  <h4 className={styles.infoLabel}>Salon Hours</h4>
                  <p className={styles.infoText}>{hours?.val1}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Container - White padding frame with gold border */}
          <div className={styles.mapFrame}>
            <iframe 
              src={map_url?.val1} 
              width="100%" 
              height="280" 
              style={{ border: 0, borderRadius: '6px' }} 
              allowFullScreen="" 
              loading="lazy"
              title="Luxe Salon Google Map Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
