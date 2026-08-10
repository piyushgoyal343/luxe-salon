import React from 'react';
import styles from './About.module.css';
import { ArrowRight } from 'lucide-react';

export default function About({ data }) {
  if (!data) return null;
  const { subtitle, title, description, cta, image } = data;

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="about" className={styles.about}>
      {/* Decorative outline drawing overlay (using CSS background/mask) */}
      <div className={styles.flowerOverlay}></div>

      <div className={`container ${styles.container}`}>
        {/* Left Side - Image with Floating Gold Border Frame */}
        <div className={styles.imageSide}>
          <div className={styles.goldFrame}>
            <img 
              src={image?.val1 || '/images/salon-interior.jpg'} 
              alt="Luxe Salon Interior Ambiance" 
              className={styles.aboutImage}
            />
          </div>
        </div>

        {/* Right Side - Dark Theme Typography Content */}
        <div className={styles.contentSide}>
          <span className={styles.subtitle}>{subtitle?.val1 || 'ABOUT US'}</span>
          <h2 className={styles.title}>{title?.val1 || 'Where Beauty Meets Excellence'}</h2>
          
          <p className={styles.description}>
            {description?.val1 || 'At Luxe Salon, we believe beauty is confidence. Our expert stylists and therapists use premium products and the latest techniques to give you an unforgettable experience.'}
          </p>

          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>10+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>5k+</span>
              <span className={styles.statLabel}>Happy Clients</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>15+</span>
              <span className={styles.statLabel}>Beauty Experts</span>
            </div>
          </div>

          <button onClick={scrollToContact} className={styles.ctaButton}>
            <span>{cta?.val1 || 'LEARN MORE'}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
