import React, { useState, useEffect } from 'react';
import { loadSiteData } from './utils/dataLoader';

// Component Imports
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [siteData, setSiteData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await loadSiteData();
        setSiteData(data);
      } catch (err) {
        console.error("Failed to load site data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: '#FDFAF8',
        fontFamily: "'Inter', sans-serif"
      }}>
        {/* Luxury Loading Animation */}
        <div style={{
          width: '50px',
          height: '50px',
          border: '3px solid #FDF2F4',
          borderTop: '3px solid #D4828E',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '16px'
        }}></div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
        <span style={{
          color: '#D4828E',
          fontWeight: 600,
          fontSize: '14px',
          letterSpacing: '0.15em',
          textTransform: 'uppercase'
        }}>LUXE SALON</span>
      </div>
    );
  }

  if (!siteData) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '50px',
        fontFamily: "'Inter', sans-serif"
      }}>
        <h2>Error Loading Site Resources</h2>
        <p>Please check your public/data/siteData.tsv path and formats.</p>
      </div>
    );
  }

  return (
    <>
      <TopBar data={siteData.topbar} />
      <Navbar navData={siteData.nav} brandData={siteData.brand} />
      <Hero data={siteData.hero} />
      <About data={siteData.about} />
      <Services data={siteData.service} titleData={siteData.services} />
      <WhyChooseUs data={siteData.about_feature} />
      <Gallery data={siteData.portfolio_item} titleData={siteData.portfolio} />
      <Testimonials data={siteData.testimonial} />
      <Contact data={siteData.contact} servicesData={siteData.service} />
      <Footer brandData={siteData.brand} contactData={siteData.contact} navData={siteData.nav} />
    </>
  );
}
