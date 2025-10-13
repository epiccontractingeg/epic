import React, { memo } from 'react';
import { motion } from 'framer-motion';
import './Clients.scss';

const Clients: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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

  // Client logos data organized by categories

const fAndBClients = [
  { id: 1, name: 'Client 1', image: `/images/f&b/1.webp` },
  { id: 2, name: 'Client 2', image: `/images/f&b/2.webp` },
  { id: 3, name: 'Client 3', image: `/images/f&b/3.webp` },
  { id: 4, name: 'Client 4', image: `/images/f&b/4.webp` },
  { id: 5, name: 'Client 5', image: `/images/f&b/5.webp` },
  { id: 6, name: 'Client 6', image: `/images/f&b/6.webp` },
  { id: 7, name: 'Client 7', image: `/images/f&b/7.webp` },
  { id: 8, name: 'Client 8', image: `/images/f&b/8.webp` },
  { id: 9, name: 'Client 9', image: `/images/f&b/9.webp` },
  { id: 10, name: 'Client 10', image: `/images/f&b/10.webp` },
  { id: 11, name: 'Client 11', image: `/images/f&b/11.webp` },
  { id: 12, name: 'Client 12', image: `/images/f&b/12.webp` },
  { id: 13, name: 'Client 13', image: `/images/f&b/13.webp` },
  { id: 14, name: 'Client 14', image: `/images/f&b/14.webp` },
  { id: 15, name: 'Client 15', image: `/images/f&b/15.webp` },
  { id: 16, name: 'Client 16', image: `/images/f&b/16.webp` },
  { id: 17, name: 'Client 17', image: `/images/f&b/17.webp` },
  { id: 18, name: 'Client 18', image: `/images/f&b/18.webp` },
  { id: 19, name: 'Client 19', image: `/images/f&b/19.webp` },
  { id: 20, name: 'Client 20', image: `/images/f&b/20.webp` },
  { id: 21, name: 'Client 21', image: `/images/f&b/21.webp` },
  { id: 22, name: 'Client 22', image: `/images/f&b/22.webp` },
];


  const retailClients = [
    { id: 1, name: 'Client 1', image: '/images/retail/1.webp' },
    { id: 2, name: 'Client 2', image: '/images/retail/2.webp' },
    { id: 3, name: 'Client 3', image: '/images/retail/3.webp' },
    { id: 4, name: 'Client 4', image: '/images/retail/4.webp' },
    { id: 5, name: 'Client 5', image: '/images/retail/5.webp' },
    { id: 6, name: 'Client 6', image: '/images/retail/6.webp' },
    { id: 7, name: 'Client 7', image: '/images/retail/7.webp' },
    { id: 8, name: 'Client 8', image: '/images/retail/8.webp' },
    { id: 9, name: 'Client 9', image: '/images/retail/9.webp' },
    { id: 10, name: 'Client 10', image: '/images/retail/10.webp' },
    { id: 11, name: 'Client 11', image: '/images/retail/11.webp' },
    { id: 12, name: 'Client 12', image: '/images/retail/12.webp' },
    { id: 13, name: 'Client 13', image: '/images/retail/13.webp' },
    { id: 14, name: 'Client 14', image: '/images/retail/14.webp' },
    { id: 15, name: 'Client 15', image: '/images/retail/15.webp' },
  ];

  const corporatesClients = [
    { id: 1, name: 'Client 1', image: '/images/corporates/1.webp' },
    { id: 2, name: 'Client 2', image: '/images/corporates/2.webp' },
    { id: 3, name: 'Client 3', image: '/images/corporates/3.webp' },
    { id: 4, name: 'Client 4', image: '/images/corporates/4.webp' },
    { id: 5, name: 'Client 5', image: '/images/corporates/5.webp' },
    { id: 6, name: 'Client 6', image: '/images/corporates/6.webp' },
    { id: 7, name: 'Client 7', image: '/images/corporates/7.webp' },
    { id: 8, name: 'Client 8', image: '/images/corporates/8.webp' },
    { id: 9, name: 'Client 9', image: '/images/corporates/9.webp' },
    { id: 10, name: 'Client 10', image: '/images/corporates/10.webp' },
    { id: 11, name: 'Client 11', image: '/images/corporates/11.webp' },
    { id: 12, name: 'Client 12', image: '/images/corporates/12.webp' },
  ];

  // Case studies data
  const caseStudies = [
    {
      id: 1,
      title: 'Modern Office Complex',
      category: 'Food & Beverage',
      description: 'A comprehensive glazing solution for a 10-story office building, featuring energy-efficient curtain walls and custom interior glass partitions.'
    },
    {
      id: 2,
      title: 'Luxury Residential Development',
      category: 'Retail Stores',
      description: 'Custom glass railings, shower enclosures, and decorative glass elements for a high-end residential community.'
    },
    {
      id: 3,
      title: 'Retail Shopping Center',
      category: 'Corporates',
      description: 'Storefront systems and entrance doors for a major shopping center, combining functionality with aesthetic appeal.'
    },
  ];

  return (
    <div className="clients-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Our <span className="highlight">Clients</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Trusted by leading businesses and homeowners for premium glass and aluminum solutions
          </motion.p>
        </div>
      </section>

      {/* Clients Logos - Construction Companies */}
      <section className="section clients-logos">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}><span className="highlight">F & B Clients</span></motion.h2>
            <motion.p variants={itemVariants}>
              Leading F & B companies trust us for their premium glass and aluminum solutions
            </motion.p>
          </motion.div>

          <div className="logos-slider">
            <div className="slide-track">
              {/* First set of items */}
              {fAndBClients.map((client, index) => (
                <motion.div
                  key={`${client.id}-1`}
                  className="logo-item"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt={client.name} decoding="async" onError={(e) => {
                      (e.currentTarget.closest('.logo-item') as HTMLElement)!.style.display = 'none';
                    }} />
                  </div>
                </motion.div>
              ))}
              {/* Duplicate set of items for seamless loop */}
              {fAndBClients.map((client) => (
                <motion.div
                  key={`${client.id}-2`}
                  className="logo-item"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt={client.name} decoding="async" onError={(e) => {
                      (e.currentTarget.closest('.logo-item') as HTMLElement)!.style.display = 'none';
                    }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clients Logos - Architectural Firms */}
      <section className="section clients-logos">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}> <span className="highlight">Retail Clients</span></motion.h2>
            <motion.p variants={itemVariants}>
              Leading retail stores trust us for their premium glass and aluminum solutions
            </motion.p>
          </motion.div>

          <div className="logos-slider">
            <div className="slide-track">
              {/* First set of items */}
              {retailClients.map((client, index) => (
                <motion.div
                  key={`${client.id}-1`}
                  className="logo-item"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt={client.name} decoding="async" onError={(e) => {
                      (e.currentTarget.closest('.logo-item') as HTMLElement)!.style.display = 'none';
                    }} />
                  </div>
                </motion.div>
              ))}
              {/* Duplicate set of items for seamless loop */}
              {retailClients.map((client) => (
                <motion.div
                  key={`${client.id}-2`}
                  className="logo-item"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt={client.name} decoding="async" onError={(e) => {
                      (e.currentTarget.closest('.logo-item') as HTMLElement)!.style.display = 'none';
                    }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clients Logos - Commercial Clients */}
      <section className="section clients-logos">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}><span className="highlight">Commercial Clients</span></motion.h2>
            <motion.p variants={itemVariants}>
              Leading corporates trust us for their premium glass and aluminum solutions
            </motion.p>
          </motion.div>

          <div className="logos-slider">
            <div className="slide-track">
              {/* First set of items */}
              {corporatesClients.map((client, index) => (
                <motion.div
                  key={`${client.id}-1`}
                  className="logo-item"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt={client.name} decoding="async" onError={(e) => {
                      (e.currentTarget.closest('.logo-item') as HTMLElement)!.style.display = 'none';
                    }} />
                  </div>
                </motion.div>
              ))}
              {/* Duplicate set of items for seamless loop */}
              {corporatesClients.map((client) => (
                <motion.div
                  key={`${client.id}-2`}
                  className="logo-item"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt={client.name} decoding="async" onError={(e) => {
                      (e.currentTarget.closest('.logo-item') as HTMLElement)!.style.display = 'none';
                    }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Case Studies */}
      <section className="section case-studies">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>Featured <span className="highlight">Case Studies</span></motion.h2>
            <motion.p variants={itemVariants}>
              Explore some of our most successful client projects
            </motion.p>
          </motion.div>

          <div className="case-studies-grid">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                className="case-study-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="case-study-image">
                  <div className="image-placeholder"></div>
                  <div className="category-tag">{study.category}</div>
                </div>
                <div className="case-study-content">
                  <h3>{study.title}</h3>
                  <p>{study.description}</p>
                  <a href={`/projects/${study.id}`} className="btn btn-outline">View Case Study</a>
                </div>
              </motion.div>
            ))}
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
            <h2>Join Our Growing List of Satisfied Clients</h2>
            <p>Contact us today to discuss how we can help with your glass and aluminum needs</p>
            <a href="/contact" className="btn btn-primary">Get in Touch</a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default memo(Clients);