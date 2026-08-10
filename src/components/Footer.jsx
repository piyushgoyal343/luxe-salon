import React from 'react';
import styles from './Footer.module.css';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer({ brandData, contactData, navData }) {
  const handleLinkClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  const navKeys = ['home', 'about', 'services', 'gallery', 'contact'];

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        {/* Column 1 - Brand Info */}
        <div className={styles.col}>
          <div className={styles.logo} onClick={() => handleLinkClick('home')}>
            <span className={styles.brandName}>{brandData?.name?.val1 || 'LUXE'}</span>
            <span className={styles.brandTagline}>{brandData?.tagline?.val1 || 'SALON & BEAUTY'}</span>
          </div>
          <p className={styles.aboutText}>
            Experience premium beauty services designed to celebrate your unique style. Our luxurious space, professional therapists, and organic products offer the ultimate retreat for self-care.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialLink} aria-label="Instagram"><Instagram size={16} /></a>
            <a href="#" className={styles.socialLink} aria-label="Facebook"><Facebook size={16} /></a>
          </div>
        </div>

        {/* Column 2 - Links */}
        <div className={styles.col}>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linksList}>
            {navKeys.map((key) => {
              const item = navData?.[key];
              if (!item) return null;
              return (
                <li key={key}>
                  <button onClick={() => handleLinkClick(key)} className={styles.footerLink}>
                    {item.val1}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Column 3 - Operating Hours & Location */}
        <div className={styles.col}>
          <h3 className={styles.colTitle}>Opening Hours</h3>
          <div className={styles.hours}>
            <p className={styles.hoursRow}>
              <span>Monday - Saturday:</span>
              <span>9:00 AM - 8:00 PM</span>
            </p>
            <p className={styles.hoursRow}>
              <span>Sunday:</span>
              <span>10:00 AM - 6:00 PM</span>
            </p>
          </div>

          <div className={styles.contactDetails}>
            <div className={styles.contactItem}>
              <MapPin size={14} className={styles.icon} />
              <span>{contactData?.address?.val1 || '123 Beauty Street, Mumbai, India'}</span>
            </div>
            <div className={styles.contactItem}>
              <Phone size={14} className={styles.icon} />
              <span>{contactData?.phone?.val1 || '+91 98765 43210'}</span>
            </div>
            <div className={styles.contactItem}>
              <Mail size={14} className={styles.icon} />
              <span>{contactData?.email?.val1 || 'appointments@luxesalon.com'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className="container">
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Luxe Salon & Beauty. All rights reserved. Designed with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}
