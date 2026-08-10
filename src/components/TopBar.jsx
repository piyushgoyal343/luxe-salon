import React from 'react';
import styles from './TopBar.module.css';
import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';

export default function TopBar({ data }) {
  if (!data) return null;
  const { address, phone, instagram, facebook, whatsapp } = data;

  return (
    <div className={styles.topBar}>
      <div className={`container ${styles.container}`}>
        <div className={styles.left}>
          {address && (
            <div className={styles.item}>
              <MapPin size={14} className={styles.icon} />
              <span>{address.val1}</span>
            </div>
          )}
        </div>
        <div className={styles.right}>
          {phone && (
            <a href={`tel:${phone.val1.replace(/\s+/g, '')}`} className={styles.item}>
              <Phone size={14} className={styles.icon} />
              <span>{phone.val1}</span>
            </a>
          )}
          <div className={styles.socials}>
            {instagram && (
              <a href={instagram.val1} target="_blank" rel="noreferrer" aria-label="Instagram" className={styles.socialLink}>
                <Instagram size={14} />
              </a>
            )}
            {facebook && (
              <a href={facebook.val1} target="_blank" rel="noreferrer" aria-label="Facebook" className={styles.socialLink}>
                <Facebook size={14} />
              </a>
            )}
            {whatsapp && (
              <a href={whatsapp.val1} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={styles.socialLink}>
                <span className={styles.whatsappText}>WA</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
