import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Services.scss';

const Services: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  // Services data
  const services = [
    {
      id: 1,
      title: 'Glass Facades',
      icon: 'building',
      description: 'Our glass facade systems provide modern, frameless solutions including Jumbo systems and Spider fixings. These innovative installations create stunning architectural designs with maximum transparency and minimal structural interruption.',
      features: [
        'Frameless Glass Systems',
        'Jumbo Glass Panels',
        'Spider Fixings',
        'Structural Glazing',
        'Energy-Efficient Glass',
        'Custom Shapes & Designs'
      ]
    },
    {
      id: 2,
      title: 'Curtain Walls',
      icon: 'columns',
      description: 'High-quality curtain wall systems designed for commercial and residential buildings. Our curtain walls combine structural integrity with aesthetic appeal, providing excellent thermal performance and natural lighting.',
      features: [
        'Stick Curtain Walls',
        'Unitized Systems',
        'Semi-Unitized Walls',
        'Blast Resistant Glass',
        'Thermal Break Systems',
        'Custom Finishes'
      ]
    },
    {
      id: 3,
      title: 'Aluminum Systems',
      icon: 'cogs',
      description: 'Comprehensive aluminum solutions including sliding, hinged, and folding doors, windows, and slim partitions. Our aluminum systems are designed for durability, energy efficiency, and modern aesthetics.',
      features: [
        'Sliding Doors',
        'Hinged Doors',
        'Folding Doors',
        'Sliding Windows',
        'Casement Windows',
        'Slim Partitions'
      ]
    },
    {
      id: 4,
      title: 'Glass Handrails',
      icon: 'grip-lines',
      description: 'Durable glass handrail systems that combine safety with contemporary design. Our glass handrails provide unobstructed views while meeting all safety standards and building codes.',
      features: [
        'Frameless Glass Rails',
        'Laminated Safety Glass',
        'Stainless Steel Supports',
        'Custom Heights',
        'Corner Solutions',
        'Indoor & Outdoor Use'
      ]
    },
    {
      id: 5,
      title: 'Shower Cabinets',
      icon: 'bath',
      description: 'Premium shower enclosure solutions that combine elegant design with superior functionality. Our shower cabinets feature high-quality glass and aluminum construction for long-lasting performance.',
      features: [
        'Frameless Designs',
        'Sliding Doors',
        'Hinged Doors',
        'Corner Solutions',
        'Walk-in Enclosures',
        'Custom Hardware'
      ]
    },
    {
      id: 6,
      title: 'Partitions',
      icon: 'divide',
      description: 'Durable aluminum partition systems designed for both residential and commercial spaces. Our partitions provide flexible space division with excellent acoustic and thermal properties.',
      features: [
        'Office Partitions',
        'Room Dividers',
        'Sliding Partitions',
        'Folding Systems',
        'Glass & Aluminum',
        'Acoustic Solutions'
      ]
    },
    {
      id: 7,
      title: 'Photocell Doors',
      icon: 'door-open',
      description: 'Modern automatic door systems with photocell technology for enhanced safety and convenience. Our photocell doors combine sleek design with reliable automated operation.',
      features: [
        'Automatic Operation',
        'Safety Sensors',
        'Energy Efficiency',
        'Weather Resistance',
        'Custom Programming',
        'Maintenance Access'
      ]
    },
    {
      id: 8,
      title: 'Mirror Works',
      icon: 'square',
      description: 'Custom designed mirror installations that enhance any space with modern style and functionality. Our mirror works include decorative elements, bathroom mirrors, and architectural features.',
      features: [
        'Decorative Mirrors',
        'Bathroom Mirrors',
        'Architectural Features',
        'Backlit Mirrors',
        'Custom Shapes',
        'Safety Glass Options'
      ]
    },
    {
      id: 9,
      title: 'Pergolas',
      icon: 'umbrella-beach',
      description: 'Customized pergola systems that provide outdoor shade and architectural interest. Our pergolas combine aluminum construction with glass elements for modern outdoor living spaces.',
      features: [
        'Aluminum Frames',
        'Glass Roofs',
        'Retractable Systems',
        'Custom Designs',
        'Weather Protection',
        'Lighting Integration'
      ]
    },
    {
      id: 10,
      title: 'Windows & Doors',
      icon: 'window-maximize',
      description: 'Premium window and door solutions combining style with superior functionality. Our systems offer excellent thermal performance, security, and contemporary design.',
      features: [
        'Casement Windows',
        'Sliding Windows',
        'French Doors',
        'Bi-fold Doors',
        'Security Features',
        'Energy Efficiency'
      ]
    },
    {
      id: 11,
      title: 'Louvers',
      icon: 'wind',
      description: 'Aluminum and metal louver systems in all profile types for ventilation and light control. Our louvers provide excellent air flow while offering protection from sun and rain.',
      features: [
        'Fixed Louvers',
        'Adjustable Blades',
        'Motorized Systems',
        'Custom Profiles',
        'Weather Protection',
        'Insect Screens'
      ]
    },
    {
      id: 12,
      title: 'Rolling Shutters',
      icon: 'shield-alt',
      description: 'Premium quality aluminum rolling shutter systems designed for maximum safety and security. Our rolling shutters combine durability with sleek design for residential and commercial applications.',
      features: [
        'Manual Operation',
        'Motorized Systems',
        'Security Grilles',
        'Insulated Options',
        'Custom Colors',
        'Remote Control'
      ]
    }
  ];

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Our <span className="highlight">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Comprehensive glass and aluminum solutions for all your needs
          </motion.p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section services-overview">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>What We <span className="highlight">Offer</span></motion.h2>
            <motion.p variants={itemVariants}>
              At EPIC Glass & Aluminum, we provide a wide range of high-quality services to meet your residential and commercial needs.
            </motion.p>
          </motion.div>

          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 50 }}
                animate={index === 0 ? { opacity: 1, y: 0 } : undefined}
                whileInView={index !== 0 ? { opacity: 1, y: 0 } : undefined}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="service-header">
                  <div className="service-icon">
                    {index+1}
                  </div>
                  <h3>{service.title}</h3>
                </div>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>
                      <i className="fas fa-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="service-footer">
                  <Link to="/contact" className="btn btn-outline">Request Quote</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section process">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>Our <span className="highlight">Process</span></motion.h2>
            <motion.p variants={itemVariants}>
              We follow a streamlined process to ensure your project is completed efficiently and to your satisfaction.
            </motion.p>
          </motion.div>

          <div className="process-steps">
            {/* Step 1 */}
            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Consultation</h3>
                <p>We begin with a thorough consultation to understand your needs, preferences, and project requirements. Our experts will provide guidance and recommendations based on your specific situation.</p>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Design & Planning</h3>
                <p>Our design team creates detailed plans and specifications for your project. We work closely with you to refine the design until it perfectly matches your vision and requirements.</p>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Fabrication</h3>
                <p>Using premium materials and state-of-the-art technology, we fabricate your glass and aluminum components to precise specifications, ensuring the highest quality and perfect fit.</p>
              </div>
            </motion.div>

            {/* Step 4 */}
            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Installation</h3>
                <p>Our experienced installation team handles the installation process with precision and care, ensuring minimal disruption to your home or business while delivering exceptional results.</p>
              </div>
            </motion.div>

            {/* Step 5 */}
            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Final Inspection</h3>
                <p>We conduct a thorough inspection to ensure everything meets our high standards and your expectations. We don't consider the job complete until you are fully satisfied with the results.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to Transform Your Space?</h2>
            <p>Contact us today to discuss your project and get a free quote</p>
            <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default memo(Services);