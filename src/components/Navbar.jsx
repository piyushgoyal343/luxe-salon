import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import { Menu, X } from 'lucide-react';

export default function Navbar({ navData, brandData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setIsOpen(false);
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
    <nav className={`${styles.navbar} ${isSticky ? styles.sticky : ''}`}>
      <div className={`container ${styles.container}`}>
        {/* Logo Section */}
        <div className={styles.logo} onClick={() => handleLinkClick('home')}>
          <span className={styles.brandName}>{brandData?.name?.val1 || 'LUXE'}</span>
          <span className={styles.brandTagline}>{brandData?.tagline?.val1 || 'SALON & BEAUTY'}</span>
        </div>

        {/* Desktop Menu */}
        <ul className={styles.navMenu}>
          {navKeys.map((key) => {
            const item = navData?.[key];
            if (!item) return null;
            return (
              <li key={key} className={styles.navItem}>
                <button onClick={() => handleLinkClick(key)} className={styles.navLink}>
                  {item.val1}
                </button>
              </li>
            );
          })}
        </ul>

        {/* CTA Button */}
        <div className={styles.ctaWrapper}>
          <button onClick={() => handleLinkClick('contact')} className={styles.ctaButton}>
            BOOK APPOINTMENT
          </button>
        </div>

        {/* Hamburger Icon */}
        <button className={styles.hamburger} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileNavList}>
          {navKeys.map((key) => {
            const item = navData?.[key];
            if (!item) return null;
            return (
              <li key={key} className={styles.mobileNavItem}>
                <button onClick={() => handleLinkClick(key)} className={styles.mobileNavLink}>
                  {item.val1}
                </button>
              </li>
            );
          })}
          <li className={styles.mobileNavItem}>
            <button onClick={() => handleLinkClick('contact')} className={styles.mobileCtaButton}>
              BOOK APPOINTMENT
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
