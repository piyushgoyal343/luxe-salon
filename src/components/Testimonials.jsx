import React, { useState, useEffect } from 'react';
import styles from './Testimonials.module.css';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials({ data }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1024) {
        setVisibleCount(3);
      } else if (width >= 768) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    handleResize(); // Set initial
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!data || data.length === 0) return null;

  const totalItems = data.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalItems - visibleCount : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= totalItems - visibleCount ? 0 : prev + 1));
  };

  // Get current visible subset of data (with wrap-around index safety)
  const getVisibleItems = () => {
    const items = [];
    for (let i = 0; i < visibleCount; i++) {
      const idx = (currentIndex + i) % totalItems;
      items.push(data[idx]);
    }
    return items;
  };

  const visibleItems = getVisibleItems();

  return (
    <section className={`section-padding ${styles.testimonials}`}>
      <div className="container">
        {/* Section Heading */}
        <div className={`text-center ${styles.headingRow}`}>
          <div>
            <span className="section-subtitle">TESTIMONIALS</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>
          {/* Slide Navigation Controls */}
          <div className={styles.controls}>
            <button onClick={handlePrev} className={styles.arrowBtn} aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            <button onClick={handleNext} className={styles.arrowBtn} aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Slider Cards Container */}
        <div className={styles.slider}>
          {visibleItems.map((item, index) => {
            const stars = Array.from({ length: 5 }, (_, i) => i < parseInt(item.val4 || '5'));
            const initials = item.val1.split(' ').map(n => n[0]).join('');

            return (
              <div key={`${item.id}-${index}`} className={styles.card}>
                {/* Rating stars */}
                <div className={styles.stars}>
                  {stars.map((active, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      fill={active ? 'var(--gold-accent)' : 'none'} 
                      color="var(--gold-accent)" 
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className={styles.text}>"{item.val2}"</p>

                {/* Client Profile */}
                <div className={styles.clientProfile}>
                  <div className={styles.avatar}>
                    <span>{initials}</span>
                  </div>
                  <div className={styles.info}>
                    <h3 className={styles.name}>{item.val1}</h3>
                    <span className={styles.verified}>Verified Client</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
