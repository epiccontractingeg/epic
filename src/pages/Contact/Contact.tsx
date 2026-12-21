import React, { useState, useRef, memo } from 'react';
import { motion } from 'framer-motion';
import Map, { MapRef } from '../../components/Map/Map';
import Seo from '../../seo/Seo';
import { BUSINESS, breadcrumbSchema } from '../../seo/site';
import './Contact.scss';

const Contact: React.FC = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    projectType: 'Glass Facades'
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: ''
  });

  // Map ref
  const mapRef = useRef<MapRef>(null);
  
  // Animation variants
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      } 
    },
    exit: { opacity: 0 }
  };
  
  const itemVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1
    },
    exit: { y: 50, opacity: 0 },
    transition: { duration: 0.6 }
  };
  
  const mapVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { 
      opacity: 1, 
      scale: 1
    },
    exit: { opacity: 0, scale: 0.8 },
    transition: { duration: 0.8 }
  };
  
  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    setFormStatus({
      submitted: true,
      error: false,
      message: 'Thank you for your message! We will get back to you soon.'
    });
    
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
      projectType: 'Glass Facades'
    });
    
    // Reset form status after 5 seconds
    setTimeout(() => {
      setFormStatus({
        submitted: false,
        error: false,
        message: ''
      });
    }, 5000);
  };

  // Handle map centering
  const handleCenterMap = () => {
    if (mapRef.current) {
      mapRef.current.centerMap();
    }
  };

  return (
    <motion.div 
      className="contact-page"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <Seo
        title="Contact Us – Free Site Inspection | تواصل معنا"
        description={`Contact EPIC Glass & Aluminum, Building 19 El Narges, Fifth Settlement, New Cairo. Call ${BUSINESS.phoneLocal} or email ${BUSINESS.email} for a free site inspection and quotation. اتصل بنا لمعاينة مجانية.`}
        path="/contact"
        jsonLd={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])]}
      />
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <motion.h1 variants={itemVariants}>
            <span className="highlight">Contact</span> Us
          </motion.h1>
          <motion.p variants={itemVariants}>
            Get in touch with our team to discuss your glass and aluminum project requirements.
          </motion.p>
        </div>
      </section>
      
      {/* Contact Information */}
      <section className="contact-info section-padding">
        <div className="container">
          <motion.div className="section-header text-center" variants={itemVariants}>
            <h2>Get In Touch</h2>
            <p>We're here to answer any questions you have about our services.</p>
          </motion.div>
          
          <motion.div className="info-cards" variants={itemVariants}>
            <div className="info-card">
              <div className="icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3>Visit Us</h3>
              <p>New Cairo, 5th settlement, El Narges B 19, 4th floor</p>
            </div>
            
            <div className="info-card">
              <div className="icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <h3>Call Us</h3>
              <p>Phone: <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneLocal}</a></p>
            </div>
            
            <div className="info-card">
              <div className="icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email Us</h3>
              <p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
            </div>
            
            <div className="info-card">
              <div className="icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Working Hours</h3>
              <p>Sun - Thu: 9am - 5pm</p>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Contact Form and Map */}
      <section className="contact-form-section section-padding bg-light">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <motion.div className="form-container" variants={itemVariants}>
              <h3>Send Us a Message</h3>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              
              {formStatus.submitted && (
                <div className={`form-message ${formStatus.error ? 'error' : 'success'}`}>
                  {formStatus.message}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="company">Company Name</label>
                  <input 
                    type="text" 
                    id="company" 
                    name="company" 
                    value={formData.company} 
                    onChange={handleChange} 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="projectType">Project Type</label>
                  <select 
                    id="projectType" 
                    name="projectType" 
                    value={formData.projectType} 
                    onChange={handleChange}
                  >
                    <option value="Glass Facades">Glass Facades</option>
                    <option value="Aluminum Structures">Aluminum Structures</option>
                    <option value="Interior Glass">Interior Glass</option>
                    <option value="Custom Projects">Custom Projects</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={5} 
                    value={formData.message} 
                    onChange={handleChange} 
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </motion.div>
            
            {/* Map */}
            <motion.div variants={mapVariants} className="map-wrapper">
              <div className="map-header">
                <button
                  onClick={handleCenterMap}
                  className="center-map-btn"
                  title="Center map on our location"
                >
                  <i className="fas fa-crosshairs"></i> Center Map
                </button>
              </div>
              <Map ref={mapRef} center={[30.00175, 31.4607778]} zoom={15} />
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default memo(Contact);