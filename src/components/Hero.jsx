import React from 'react';
import styles from './Hero.module.css';
import { ArrowRight } from 'lucide-react';

export default function Hero({ data }) {
  if (!data) return null;
  const { subtitle, title, title_accent, description, cta, image } = data;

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
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.container}`}>
        {/* Left Content Side */}
        <div className={styles.content}>
          <div className={styles.lineBadge}>
            <span className={styles.line}></span>
            <span className={styles.subtitle}>{subtitle?.val1 || 'LOOK GOOD, FEEL BEAUTIFUL'}</span>
          </div>
          
          <h1 className={styles.title}>
            {title?.val1 || 'Beauty is our'} <span className={styles.italicAccent}>{title_accent?.val1 || 'Passion'}</span>
          </h1>
          
          <p className={styles.description}>
            {description?.val1 || 'Experience premium salon & beauty services crafted to bring out the best in you.'}
          </p>
          
          <button onClick={scrollToContact} className={styles.ctaButton}>
            <span>{cta?.val1 || 'BOOK APPOINTMENT'}</span>
            <ArrowRight size={16} className={styles.arrowIcon} />
          </button>


        </div>

        {/* Right Image Side */}
        <div className={styles.imageWrapper}>
          <div className={styles.heroBgCircle}></div>
          <img 
            src={image?.val1 || '/images/hero-bg.jpg'} 
            alt="Luxe Salon Beauty Portrait" 
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
}
