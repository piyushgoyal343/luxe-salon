import React from 'react';
import styles from './Pricing.module.css';

export default function Pricing({ data, titleData }) {
  if (!data || data.length === 0) return null;

  // Split items into 2 columns
  const halfLength = Math.ceil(data.length / 2);
  const leftColItems = data.slice(0, halfLength);
  const rightColItems = data.slice(halfLength);

  const handleBookNow = (serviceName) => {
    const message = encodeURIComponent(`Hello Luxe Salon, I would like to book an appointment for ${serviceName}.`);
    const whatsappUrl = `https://wa.me/919876543210?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="pricing" className={`section-padding ${styles.pricing}`}>
      <div className="container">
        {/* Section Heading */}
        <div className="text-center">
          <span className="section-subtitle">{titleData?.subtitle?.val1 || 'PREMIUM TREATMENTS'}</span>
          <h2 className="section-title">{titleData?.title?.val1 || 'Our Menu & Pricing'}</h2>
        </div>

        {/* Two Column Layout */}
        <div className={styles.menuGrid}>
          {/* Left Column */}
          <div className={styles.column}>
            {leftColItems.map((item) => (
              <div key={item.id} className={styles.menuItem} onClick={() => handleBookNow(item.val1)}>
                <div className={styles.mainRow}>
                  <span className={styles.name}>{item.val1}</span>
                  <span className={styles.dots}></span>
                  <span className={styles.price}>{item.val2}</span>
                </div>
                {item.val3 && <span className={styles.desc}>{item.val3}</span>}
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className={styles.column}>
            {rightColItems.map((item) => (
              <div key={item.id} className={styles.menuItem} onClick={() => handleBookNow(item.val1)}>
                <div className={styles.mainRow}>
                  <span className={styles.name}>{item.val1}</span>
                  <span className={styles.dots}></span>
                  <span className={styles.price}>{item.val2}</span>
                </div>
                {item.val3 && <span className={styles.desc}>{item.val3}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
