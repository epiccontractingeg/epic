import React, { memo } from 'react';
import { motion } from 'framer-motion';
import './Home.scss';

const Home: React.FC = () => {
  // Animation variants - optimized for performance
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

  const fadeInUpVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h1 variants={itemVariants}>
              <span className="highlight">WHY CHOOSE</span> EPIC
            </motion.h1>
            <motion.p variants={itemVariants}>
              CHOOSING EPIC MEANS CHOOSING CERTAINTY. WE ELIMINATE THE RISKS CONTRACTORS FACE IN QUALITY, TIME, AND COST.
            </motion.p>
            <motion.div className="hero-buttons" variants={itemVariants}>
              <a href="/services" className="btn btn-primary" aria-label="Our Services">Our Services</a>
              <a href="/contact" className="btn btn-outline" aria-label="Contact Us">Contact Us</a>
            </motion.div>
          </motion.div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* About Section */}
      <section className="section about">
        <div className="container">
          <motion.div 
            className="section-header text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>About <span className="highlight">EPIC</span></motion.h2>
            <motion.p variants={itemVariants}>
              We specialize in premium glass and aluminum solutions for residential and commercial projects.
            </motion.p>
          </motion.div>

          <div className="about-content">
            <motion.div 
              className="about-image"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="image-placeholder"></div>
            </motion.div>

            <motion.div 
              className="about-text"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.h3 variants={itemVariants}>OUR STORY</motion.h3>
              <motion.p variants={itemVariants}>
                EPIC WAS FOUNDED WITH A CLEAR VISION: TO SET A NEW BENCHMARK IN THE GLASS AND ALUMINUM CONTRACTING INDUSTRY.
              </motion.p>
              <motion.p variants={itemVariants}>
                WE STARTED BY FOCUSING ON SOLVING THE MARKET'S BIGGEST PAIN POINTS—DELAYS, INCONSISTENT QUALITY, AND OVERPRICED SERVICES.
              </motion.p>
              <motion.p variants={itemVariants}>
                OVER THE YEARS, WE HAVE BUILT A REPUTATION FOR RELIABILITY, EFFICIENCY, AND OUTSTANDING CRAFTSMANSHIP.
              </motion.p>
              <motion.p variants={itemVariants}>
                OUR JOURNEY IS DRIVEN BY THE PASSION TO CREATE MODERN FAÇADES AND INTERIORS THAT COMBINE AESTHETICS WITH FUNCTIONALITY.
              </motion.p>
              <motion.p variants={itemVariants}>
                TODAY, EPIC STANDS AS A TRUSTED PARTNER FOR CONTRACTORS, DEVELOPERS, AND BUSINESSES ACROSS EGYPT.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section services-preview">
        <div className="container">
          <motion.div 
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>Our <span className="highlight">Services</span></motion.h2>
            <motion.p variants={itemVariants}>
              Discover our comprehensive range of glass and aluminum solutions
            </motion.p>
          </motion.div>

          <motion.div 
            className="services-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {/* Service Card 1 */}
            <motion.div className="service-card" variants={fadeInUpVariants}>
              <div className="service-icon">
                1
              </div>
              <h3>Glass Facades</h3>
              <p>Frameless, Jumbo and Spider systems.</p>
              <a href="/services" className="service-link" aria-label="Learn More">Learn More</a>
            </motion.div>

            {/* Service Card 2 */}
            <motion.div className="service-card" variants={fadeInUpVariants}>
              <div className="service-icon">
                2
              </div>
              <h3>Curtain Walls</h3>
              <p>High-quality curtain walls for any space.</p>
              <a href="/services" className="service-link" aria-label="Learn More">Learn More</a>
            </motion.div>

            {/* Service Card 3 */}
            <motion.div className="service-card" variants={fadeInUpVariants}>
              <div className="service-icon">
                3
              </div>
              <h3>Aluminum Systems</h3>
              <p>Including sliding, hinged and folding doors, windows and slim partions.</p>
              <a href="/services" className="service-link" aria-label="Learn More">Learn More</a>
            </motion.div>

            {/* Service Card 4 */}
            <motion.div className="service-card" variants={fadeInUpVariants}>
              <div className="service-icon">
                4
              </div>
              <h3>Glass Handrails</h3>
              <p>Durable glass handrails that combine safety with modern design.</p>
              <a href="/services" className="service-link" aria-label="Learn More">Learn More</a>
            </motion.div>

            </motion.div>

          <motion.div 
            className="text-center mt-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <a href="/services" className="btn btn-primary" aria-label="View All Services">View All Services</a>
          </motion.div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="section principles">
        <div className="container">
          <motion.div 
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>Our <span className="highlight">Guiding Principles</span></motion.h2>
            <motion.p variants={itemVariants}>
              AT EPIC, OUR WORK IS GUIDED BY STRONG VALUES THAT SHAPE EVERY PROJECT WE DELIVER. OUR CORE PRINCIPLES ENSURE EXCELLENCE IN EVERYTHING WE DO.
            </motion.p>
          </motion.div>

          <div className="principles-grid">
            <motion.div 
              className="principle-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <div className="principle-image">
                <div className="image-placeholder">1</div>
              </div>
              <h3>QUALITY FIRST</h3>
              <p>WE NEVER COMPROMISE ON MATERIALS OR WORKMANSHIP.</p>
            </motion.div>

            <motion.div 
              className="principle-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <div className="principle-image">
                <div className="image-placeholder">2</div>
              </div>
              <h3>COMMITMENT TO DEADLINES</h3>
              <p>TIMELY DELIVERY IS PART OF OUR PROMISE.</p>
            </motion.div>

            <motion.div 
              className="principle-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <div className="principle-image">
                <div className="image-placeholder">3</div>
              </div>
              <h3>INNOVATION</h3>
              <p>BRINGING MODERN DESIGNS AND ADVANCED SOLUTIONS.</p>
            </motion.div>

            <motion.div 
              className="principle-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <div className="principle-image">
                <div className="image-placeholder">4</div>
              </div>
              <h3>INTEGRITY</h3>
              <p>BUILDING TRUST WITH TRANSPARENT COMMUNICATION.</p>
            </motion.div>

            <motion.div 
              className="principle-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <div className="principle-image">
                <div className="image-placeholder">5</div>
              </div>
              <h3>CUSTOMER FOCUS</h3>
              <p>ENSURING CLIENT SATISFACTION AT EVERY STEP.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section statistics">
        <div className="container">
          <motion.div 
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}><span className="highlight">EPIC</span> in Numbers</motion.h2>
            <motion.p variants={itemVariants}>
              A QUICK SNAPSHOT OF OUR IMPACT AND ACHIEVEMENTS IN THE GLASS & ALUMINUM INDUSTRY
            </motion.p>
          </motion.div>

          <div className="stats-grid">
            <motion.div 
              className="stat-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>+450</h3>
              <p>COMPLETED PROJECTS</p>
              <span className="stat-description">SUCCESSFUL INSTALLATIONS ACROSS EGYPT INCLUDING GLASS AND ALUMINUM SYSTEMS</span>
            </motion.div>

            <motion.div 
              className="stat-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>+200</h3>
              <p>SATISFIED CLIENTS</p>
              <span className="stat-description">TRUSTED BY LEADING COMPANIES AND CONTRACTORS</span>
            </motion.div>

            <motion.div 
              className="stat-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>+50</h3>
              <p>SKILLED EMPLOYEES</p>
              <span className="stat-description">ENGINEERS, TECHNICIANS & SUPPORT STAFF DEDICATED TO QUALITY</span>
            </motion.div>

            <motion.div 
              className="stat-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>17,000+ M²</h3>
              <p>INSTALLED ANNUALLY</p>
              <span className="stat-description">HIGH INSTALLATION CAPACITY WITH CONSISTENT PERFORMANCE</span>
            </motion.div>

            <motion.div 
              className="stat-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>+90%</h3>
              <p>ON-TIME DELIVERY RATE</p>
              <span className="stat-description">CONSISTENT AND RELIABLE PROJECT COMPLETION</span>
            </motion.div>

            <motion.div 
              className="stat-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>+30%</h3>
              <p>ANNUAL GROWTH</p>
              <span className="stat-description">STEADY BUSINESS EXPANSION AND CLIENT BASE GROWTH</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why EPIC Section */}
      <section className="section why-epic">
        <div className="container">
          <motion.div 
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>Why <span className="highlight">EPIC</span> ?</motion.h2>
            <motion.p variants={itemVariants}>
              CHOOSING EPIC MEANS CHOOSING CERTAINTY. WE ELIMINATE THE RISKS CONTRACTORS FACE IN QUALITY, TIME, AND COST.
            </motion.p>
          </motion.div>

          <div className="why-epic-grid">
            <motion.div 
              className="why-epic-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>UNCOMPROMISED QUALITY</h3>
              <p>PREMIUM MATERIALS AND EXPERT CRAFTSMANSHIP IN EVERY PROJECT</p>
            </motion.div>

            <motion.div 
              className="why-epic-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>FULL ENGINEERING SUPERVISION</h3>
              <p>EXPERT OVERSIGHT AT EVERY STAGE OF YOUR PROJECT</p>
            </motion.div>

            <motion.div 
              className="why-epic-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>COMPETITIVE PRICING</h3>
              <p>TAILORED SOLUTIONS FOR CONTRACTORS & DEVELOPERS</p>
            </motion.div>

            <motion.div 
              className="why-epic-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>SPEED & EFFICIENCY</h3>
              <p>RAPID PROJECT STUDY, PRICING, AND EXECUTION</p>
            </motion.div>

            <motion.div 
              className="why-epic-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>FREE SITE INSPECTIONS</h3>
              <p>ACCURATE PLANNING AND ASSESSMENT FOR YOUR PROJECT</p>
            </motion.div>

            <motion.div 
              className="why-epic-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
            >
              <h3>GUARANTEED DELIVERY</h3>
              <p>PROJECTS COMPLETED ON TIME UNDER EXPERT SUPERVISION</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="section projects-preview">
        <div className="container">
          <motion.div 
            className="section-header text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>Featured <span className="highlight">Projects</span></motion.h2>
            <motion.p variants={itemVariants}>
              Explore some of our most impressive glass and aluminum installations
            </motion.p>
          </motion.div>

          <motion.div 
            className="projects-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {/* Project 1 */}
            <motion.div 
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="project-image">
                <div className="image-placeholder"></div>
                <div className="project-overlay">
                  <a href="/projects/1" className="btn btn-primary">View Project</a>
                </div>
              </div>
              <div className="project-info">
                <h3>Modern Office Complex</h3>
                <p>Commercial Glazing</p>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div 
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="project-image">
                <div className="image-placeholder"></div>
                <div className="project-overlay">
                  <a href="/projects/2" className="btn btn-primary">View Project</a>
                </div>
              </div>
              <div className="project-info">
                <h3>Luxury Residence</h3>
                <p>Residential Glass</p>
              </div>
            </motion.div>

            {/* Project 3 */}
            <motion.div 
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="project-image">
                <div className="image-placeholder"></div>
                <div className="project-overlay">
                  <a href="/projects/3" className="btn btn-primary">View Project</a>
                </div>
              </div>
              <div className="project-info">
                <h3>Retail Storefront</h3>
                <p>Commercial Glazing</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="text-center mt-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <a href="/projects" className="btn btn-primary">View All Projects</a>
          </motion.div>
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
            <h2>Ready to Start Your Project?</h2>
            <p>Contact us today for a free consultation and quote</p>
            <a href="/contact" className="btn btn-primary">Get in Touch</a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default memo(Home);