import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BUSINESS, SERVICES } from '../../seo/site';
import './Footer.scss';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  // Animation variants
  const footerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        staggerChildren: 0.1,
      },
    },
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  
  return (
    <motion.footer 
      className="footer"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="footer-container">
        <div className="footer-content">
          <motion.div className="footer-logo" variants={itemVariants}>
            <h3>EPIC <span className="highlight">Glass & Aluminum</span></h3>
            <p>Transforming spaces with premium glass and aluminum solutions.</p>
            <p lang="ar" dir="rtl">ايبيك للزجاج والألومنيوم – واجهات زجاج، كرتن وول، أبواب وشبابيك ألومنيوم.</p>
            <ul className="footer-services">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div className="footer-links" variants={itemVariants}>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/clients">Our Clients</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </motion.div>
          
          <motion.div className="footer-contact" variants={itemVariants}>
            <h4>Contact Us</h4>
            <address>
              <p><strong>Address:</strong> <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">Building 19, El Narges Buildings, 4th floor, Fifth Settlement, New Cairo, Egypt</a></p>
              <p lang="ar" dir="rtl">عمارة 19، عمارات النرجس، الدور الرابع، التجمع الخامس، القاهرة الجديدة</p>
              <p><strong>Phone:</strong> <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneLocal}</a></p>
              <p><strong>Email:</strong> <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
              <p><strong>Hours:</strong> {BUSINESS.hours.label}</p>
            </address>
          </motion.div>
          
          <motion.div className="footer-social" variants={itemVariants}>
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="https://www.facebook.com/share/1FFvafmfbi/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/epic.glassandaluminum?igsh=MXZjZXkwY3E4ejFqcg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.tiktok.com/@epic.glass.aluminum?_t=ZS-90ScJb2zN1M&_r=1" target="_blank" rel="noopener noreferrer" aria-label="Tiktok">
                <i className="fab fa-tiktok"></i>
              </a>
              <a href="https://www.linkedin.com/company/epicglassandaluminum/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="footer-bottom"
          variants={itemVariants}
        >
          <p>&copy; {currentYear} EPIC Glass & Aluminum. All Rights Reserved.</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;