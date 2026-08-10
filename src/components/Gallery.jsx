import React from 'react';
import styles from './Gallery.module.css';

export default function Gallery({ data, titleData }) {
  if (!data || data.length === 0) return null;

  return (
    <section id="gallery" className={`section-padding ${styles.gallery}`}>
      <div className="container">
        {/* Section Heading */}
        <div className="text-center">
          <span className="section-subtitle">GALLERY</span>
          <h2 className="section-title">Our Creative Work</h2>
        </div>

        {/* Gallery Grid */}
        <div className={styles.grid}>
          {data.map((item) => (
            <div key={item.id} className={styles.item}>
              {/* White border frame surrounding the photo container */}
              <div className={styles.frame}>
                <div className={styles.photoContainer}>
                  <img src={item.val3} alt={item.val1} className={styles.photo} />
                </div>
                {/* Title & description statically below the image */}
                <div className={styles.caption}>
                  <h3 className={styles.title}>{item.val1}</h3>
                  <p className={styles.desc}>{item.val2}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
