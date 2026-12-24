import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Seo from '../../seo/Seo';
import { breadcrumbSchema } from '../../seo/site';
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
  { id: 1, name: 'Chickin Worx', image: require('../../assets/images/f&b/1.webp') },
  { id: 2, name: 'Roma Pizza To Go', image: require('../../assets/images/f&b/2.webp') },
  { id: 3, name: 'Izmir Saray', image: require('../../assets/images/f&b/3.webp') },
  { id: 4, name: 'Blaze', image: require('../../assets/images/f&b/4.webp') },
  { id: 5, name: 'Galal Coffee', image: require('../../assets/images/f&b/5.webp') },
  { id: 6, name: "Bell's", image: require('../../assets/images/f&b/6.webp') },
  { id: 7, name: 'Vasko Coffee', image: require('../../assets/images/f&b/7.webp') },
  { id: 9, name: 'Buffalo Burger', image: require('../../assets/images/f&b/9.webp') },
  { id: 10, name: 'House of Cocoa', image: require('../../assets/images/f&b/10.webp') },
  { id: 11, name: 'Krispy Kreme', image: require('../../assets/images/f&b/11.webp') },
  { id: 13, name: 'Haj Arafa', image: require('../../assets/images/f&b/13.webp') },
  { id: 14, name: 'Etoile Patisserie', image: require('../../assets/images/f&b/14.webp') },
  { id: 15, name: 'Second Cup', image: require('../../assets/images/f&b/15.webp') },
  { id: 16, name: "Beano's Café", image: require('../../assets/images/f&b/16.webp') },
  { id: 17, name: 'Desoky & Soda', image: require('../../assets/images/f&b/17.webp') },
  { id: 18, name: 'Starbucks', image: require('../../assets/images/f&b/18.webp') },
  { id: 19, name: 'Circle K', image: require('../../assets/images/f&b/19.webp') },
  { id: 20, name: 'Juan Valdez Café', image: require('../../assets/images/f&b/20.webp') },
  { id: 21, name: 'Social Specialty Coffee', image: require('../../assets/images/f&b/21.webp') },
  { id: 22, name: 'Meat Overdose', image: require('../../assets/images/f&b/22.webp') },
];


  const retailClients = [
    { id: 1, name: 'Under Armour', image: require('../../assets/images/retail/1.webp') },
    { id: 2, name: 'Armani Exchange', image: require('../../assets/images/retail/2.webp') },
    { id: 3, name: 'Seraj Salon', image: require('../../assets/images/retail/3.webp') },
    { id: 4, name: 'Salamlek Home', image: require('../../assets/images/retail/4.webp') },
    { id: 5, name: 'Samir & Aly', image: require('../../assets/images/retail/5.webp') },
    { id: 6, name: 'Nile Home', image: require('../../assets/images/retail/6.webp') },
    { id: 7, name: 'In Your Shoe', image: require('../../assets/images/retail/7.webp') },
    { id: 8, name: 'Adidas', image: require('../../assets/images/retail/8.webp') },
    { id: 9, name: 'Fathy Mahmoud', image: require('../../assets/images/retail/9.webp') },
    { id: 10, name: 'Tie House', image: require('../../assets/images/retail/10.webp') },
    { id: 11, name: 'Efreshli', image: require('../../assets/images/retail/11.webp') },
    { id: 12, name: 'Elaraby', image: require('../../assets/images/retail/12.webp') },
    { id: 13, name: 'Emporio Armani', image: require('../../assets/images/retail/13.webp') },
    { id: 14, name: 'Daniel Hechter', image: require('../../assets/images/retail/14.webp') },
    { id: 15, name: 'Activ Abou Alaa', image: require('../../assets/images/retail/15.webp') },
    { id: 16, name: 'Supeco', image: require('../../assets/images/retail/16.webp') },
    { id: 17, name: 'LC Waikiki', image: require('../../assets/images/retail/17.webp') },
    { id: 18, name: 'Neil Barrett', image: require('../../assets/images/retail/18.webp') },
    { id: 19, name: 'U-Turn', image: require('../../assets/images/retail/19.webp') },
    { id: 20, name: 'Reebok', image: require('../../assets/images/retail/20.webp') },
    { id: 21, name: 'DeFacto', image: require('../../assets/images/retail/21.webp') },
    { id: 22, name: 'Puma', image: require('../../assets/images/retail/22.webp') },
    { id: 23, name: 'Fitsole', image: require('../../assets/images/retail/23.webp') },
    { id: 24, name: 'Ravin', image: require('../../assets/images/retail/24.webp') },
    { id: 27, name: 'Replay', image: require('../../assets/images/retail/27.webp') },
    { id: 28, name: "Colin's", image: require('../../assets/images/retail/28.webp') },
    { id: 30, name: "Women'secret", image: require('../../assets/images/retail/30.webp') },
  ];

  const corporatesClients = [
    { id: 1, name: 'Crédit Agricole', image: require('../../assets/images/corporates/1.webp') },
    { id: 2, name: 'SVT Smart Vehicle Transport', image: require('../../assets/images/corporates/2.webp') },
    { id: 3, name: 'Konrad Adenauer Stiftung', image: require('../../assets/images/corporates/3.webp') },
    { id: 4, name: 'Forsa', image: require('../../assets/images/corporates/4.webp') },
    { id: 5, name: 'Gas Cool', image: require('../../assets/images/corporates/5.webp') },
    { id: 6, name: 'Geidea', image: require('../../assets/images/corporates/6.webp') },
    { id: 7, name: 'National Bank of Egypt', image: require('../../assets/images/corporates/7.webp') },
    { id: 8, name: 'Toyota Egypt', image: require('../../assets/images/corporates/8.webp') },
    { id: 9, name: 'Renault', image: require('../../assets/images/corporates/9.webp') },
    { id: 10, name: 'CIB', image: require('../../assets/images/corporates/10.webp') },
    { id: 11, name: 'Suez Canal Bank', image: require('../../assets/images/corporates/11.webp') },
    { id: 12, name: 'ADIB', image: require('../../assets/images/corporates/12.webp') },
    { id: 13, name: 'Vodafone', image: require('../../assets/images/corporates/13.webp') },
    { id: 14, name: 'Orange', image: require('../../assets/images/corporates/14.webp') },
    { id: 15, name: 'Al-Salam Future Academy', image: require('../../assets/images/corporates/15.webp') },
    { id: 16, name: 'Dar Al Fouad Hospitals', image: require('../../assets/images/corporates/16.webp') },
    { id: 17, name: 'El Kersh Cars', image: require('../../assets/images/corporates/17.webp') },
  ];

  // Case studies data
  const caseStudies = [
    {
      id: 'buffalo-burger-5th-settlement',
      title: 'Buffalo Burger - 5th Settlement',
      category: 'Commercial',
      description: 'A comprehensive glazing solution for this popular restaurant chain, featuring custom storefront systems and interior glass partitions.',
      thumbnail: '/photos/commercial/buffalo-burger-5th-settlement/thumb.webp'
    },
    {
      id: 'geidia-hq-el-mokattam',
      title: 'Geidea HQ - El Mokattam',
      category: 'Administrative',
      description: 'Comprehensive glass facade and interior solutions for this corporate headquarters, featuring modern office spaces and premium architectural elements.',
      thumbnail: '/photos/administrative/geidia-hq-el-mokattam/thumb.webp'
    },
    {
      id: 'villa-307-kattameya-dunes',
      title: 'Villa 307 - Kattameya Dunes',
      category: 'Residential',
      description: 'Custom glass railings, shower enclosures, and decorative glass elements for this luxury villa project.',
      thumbnail: '/photos/residential/villa-307-kattameya-dunes/thumb.webp'
    },
  ];

  return (
    <div className="clients-page">
      <Seo
        title="Our Clients – Brands, Banks & Developers"
        description="EPIC Glass & Aluminum has delivered glass and aluminum works for 200+ clients in Egypt: F&B brands like Starbucks, Krispy Kreme and Buffalo Burger, retail brands like Under Armour and Neil Barrett, banks and corporates. عملاء ايبيك."
        path="/clients"
        jsonLd={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Clients', path: '/clients' }])]}
      />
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
                  aria-hidden="true"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt="" decoding="async" onError={(e) => {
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
                  aria-hidden="true"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt="" decoding="async" onError={(e) => {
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
            <motion.h2 variants={itemVariants}><span className="highlight">Corporate Clients</span></motion.h2>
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
                  aria-hidden="true"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="logo-placeholder">
                    <img src={client.image} alt="" decoding="async" onError={(e) => {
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
                  <img src={study.thumbnail} alt={`${study.title} – glass & aluminum project by EPIC`} loading="lazy" decoding="async" />
                  <div className="category-tag">{study.category}</div>
                </div>
                <div className="case-study-content">
                  <h3>{study.title}</h3>
                  <p>{study.description}</p>
                  <Link to={`/projects/${study.category.toLowerCase()}/${study.id}`} className="btn btn-outline">View Case Study</Link>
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
            <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default memo(Clients);