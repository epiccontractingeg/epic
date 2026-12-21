import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Seo from '../../seo/Seo';
import { SERVICES, breadcrumbSchema } from '../../seo/site';
import './Services.scss';
import './ServiceDetail.scss';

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

  // Services data (shared with the service pages and structured data)
  const services = SERVICES.map((s, i) => ({ id: i + 1, ...s }));

  return (
    <div className="services-page">
      <Seo
        title="Glass & Aluminum Services in Cairo | خدمات الزجاج والألومنيوم"
        description="Glass facades, curtain walls, aluminum doors & windows, glass handrails, shower cabins, partitions, photocell doors, pergolas, louvers & rolling shutters by EPIC, New Cairo. واجهات زجاج، كرتن وول، ألومنيوم."
        path="/services"
        keywords={SERVICES.flatMap((s) => s.keywords.slice(0, 2))}
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />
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
                  <h3>
                    <Link to={`/services/${service.slug}`} className="service-title-link">{service.title}</Link>
                  </h3>
                </div>
                <p className="service-ar" lang="ar" dir="rtl">{service.titleAr}</p>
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
                  <Link to={`/services/${service.slug}`} className="btn btn-primary" aria-label={`${service.title} details`}>Details</Link>{' '}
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
