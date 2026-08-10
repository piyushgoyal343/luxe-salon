import React, { useState } from 'react';
import styles from './Services.module.css';
import { Scissors, Sparkles, Heart, Eye, Droplet, Smile, X } from 'lucide-react';

// Map of service IDs to Lucide Icons
const iconMap = {
  '1': Scissors, // Hair Care
  '2': Smile,    // Skin Care
  '3': Sparkles, // Nail Care
  '4': Heart,    // Makeup
  '5': Droplet,  // Waxing
  '6': Eye,      // Lash & Brow
};

export default function Services({ data, titleData }) {
  const [activeModal, setActiveModal] = useState(null);

  if (!data || data.length === 0) return null;

  const openModal = (service) => {
    setActiveModal(service);
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = 'auto'; // Restore scroll
  };

  const handleBookNow = (serviceName) => {
    const message = encodeURIComponent(`Hello Luxe Salon, I would like to book an appointment for ${serviceName}.`);
    const whatsappUrl = `https://wa.me/919876543210?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="services" className={`section-padding ${styles.services}`}>
      <div className="container">
        {/* Section Heading */}
        <div className="text-center">
          <span className="section-subtitle">{titleData?.subtitle?.val1 || 'OUR SERVICES'}</span>
          <h2 className="section-title">{titleData?.title?.val1 || 'We Offer Best Services For You'}</h2>
        </div>

        {/* Services Grid */}
        <div className={styles.grid}>
          {data.map((item) => {
            const IconComponent = iconMap[item.id] || Sparkles;
            // Short preview sentence from full description
            const firstSentence = item.val4 ? item.val4.split(/[.!?]/)[0] + '.' : '';

            return (
              <div 
                key={item.id} 
                className={styles.card}
                onClick={() => openModal(item)}
              >
                <div className={styles.iconCircle}>
                  <IconComponent size={24} className={styles.icon} />
                </div>
                <h3 className={styles.cardTitle}>{item.val1}</h3>
                <p className={styles.cardDesc}>{firstSentence}</p>
                <span className={styles.learnMore}>LEARN MORE →</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Overlay Modal */}
      {activeModal && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeModal} aria-label="Close modal">
              <X size={20} />
            </button>

            {/* Modal Body */}
            <div className={styles.modalGrid}>
              <div className={styles.modalImageWrapper}>
                <img 
                  src={activeModal.val3} 
                  alt={activeModal.val1} 
                  className={styles.modalImage} 
                />
              </div>
              
              <div className={styles.modalText}>
                <span className={styles.modalCategory}>Premium Service</span>
                <h3 className={styles.modalTitle}>{activeModal.val1}</h3>
                <p className={styles.modalDesc}>{activeModal.val4}</p>
                
                <div className={styles.modalActions}>
                  <button 
                    onClick={() => handleBookNow(activeModal.val1)}
                    className={styles.modalBookBtn}
                  >
                    BOOK APPOINTMENT
                  </button>
                  <button onClick={closeModal} className={styles.modalCancelBtn}>
                    Go Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
