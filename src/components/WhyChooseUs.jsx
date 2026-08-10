import React from 'react';
import styles from './WhyChooseUs.module.css';
import { Users, Award, ShieldCheck, CalendarRange } from 'lucide-react';

const iconMap = {
  '1': Users,         // Expert Staff
  '2': Award,         // Premium Products
  '3': ShieldCheck,   // Hygiene & Safety
  '4': CalendarRange, // Easy Booking
};

export default function WhyChooseUs({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <section className={`section-padding ${styles.whyChooseUs}`}>
      <div className="container">
        {/* Section Heading */}
        <div className="text-center">
          <span className="section-subtitle">WHY CHOOSE US</span>
          <h2 className="section-title">Our Commitment to You</h2>
        </div>

        {/* Badges Grid */}
        <div className={styles.grid}>
          {data.map((item) => {
            const IconComponent = iconMap[item.id] || Award;
            return (
              <div key={item.id} className={styles.card}>
                <div className={styles.iconCircle}>
                  <IconComponent size={24} className={styles.icon} />
                </div>
                <h3 className={styles.cardTitle}>{item.val1}</h3>
                <p className={styles.cardDesc}>{item.val2}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
