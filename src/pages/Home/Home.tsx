import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Seo from '../../seo/Seo';
import { BUSINESS, PROJECTS, SERVICES, GENERAL_FAQS, faqSchema, projectPath } from '../../seo/site';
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

  // Featured projects data
  const featuredProjects = ['krespe kreme - elsheikh zayed', 'second cup', 'vasko']
    .map((key) => PROJECTS.find((p) => p.key.toLowerCase() === key))
    .filter((p): p is (typeof PROJECTS)[number] => !!p)
    .map((p) => ({ id: p.slug, title: p.name, thumbnail: p.thumbnail, category: p.categoryLabel, href: projectPath(p) }));

  return (
    <div className="home-page">
      <Seo
        title="EPIC Glass & Aluminum | Glass & Aluminum Contractor in Cairo, Egypt | ايبيك للزجاج والألومنيوم"
        description="Glass facades, curtain walls, aluminum doors & windows, glass handrails, shower cabins and partitions in New Cairo since 2015. 450+ projects for Starbucks, Krispy Kreme, Buffalo Burger & more. واجهات زجاج، كرتن وول، ألومنيوم – التجمع الخامس."
        path="/"
        keywords={['glass and aluminum company Egypt', 'aluminum contractor Cairo', 'glass facade New Cairo', 'curtain wall Egypt', 'شركة زجاج وألومنيوم', 'شركة ألومنيوم التجمع الخامس', 'واجهات زجاج', 'كرتن وول']}
        jsonLd={[faqSchema(GENERAL_FAQS)]}
      />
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
              <span className="hero-kicker">EPIC Glass &amp; Aluminum — Glass &amp; Aluminum Contractor in Cairo, Egypt</span>
              <span className="highlight">WHY CHOOSE</span> EPIC
            </motion.h1>
            <motion.p variants={itemVariants}>
              CHOOSING EPIC MEANS CHOOSING CERTAINTY. WE ELIMINATE THE RISKS CONTRACTORS FACE IN QUALITY, TIME, AND COST.
            </motion.p>
            <motion.div className="hero-buttons" variants={itemVariants}>
              <Link to="/services" className="btn btn-primary" aria-label="Our Services">Our Services</Link>
              <Link to="/contact" className="btn btn-outline" aria-label="Contact Us">Contact Us</Link>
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
              <Link to="/services/glass-facades" className="service-link" aria-label="Learn More">Learn More</Link>
            </motion.div>

            {/* Service Card 2 */}
            <motion.div className="service-card" variants={fadeInUpVariants}>
              <div className="service-icon">
                2
              </div>
              <h3>Curtain Walls</h3>
              <p>High-quality curtain walls for any space.</p>
              <Link to="/services/curtain-walls" className="service-link" aria-label="Learn More">Learn More</Link>
            </motion.div>

            {/* Service Card 3 */}
            <motion.div className="service-card" variants={fadeInUpVariants}>
              <div className="service-icon">
                3
              </div>
              <h3>Aluminum Systems</h3>
              <p>Including sliding, hinged and folding doors, windows and slim partitions.</p>
              <Link to="/services/aluminum-systems" className="service-link" aria-label="Learn More">Learn More</Link>
            </motion.div>

            {/* Service Card 4 */}
            <motion.div className="service-card" variants={fadeInUpVariants}>
              <div className="service-icon">
                4
              </div>
              <h3>Glass Handrails</h3>
              <p>Durable glass handrails that combine safety with modern design.</p>
              <Link to="/services/glass-handrails" className="service-link" aria-label="Learn More">Learn More</Link>
            </motion.div>

            </motion.div>

          <motion.div 
            className="text-center mt-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <Link to="/services" className="btn btn-primary" aria-label="View All Services">View All Services</Link>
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
            {featuredProjects.map((project, index) => (
              <motion.div 
                className="project-card"
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <div className="project-image">
                  <img src={project.thumbnail} alt={`${project.title} – glass & aluminum project by EPIC`} loading="lazy" decoding="async" />
                  <div className="project-overlay">
                    <Link to={project.href} className="btn btn-primary">View Project</Link>
                  </div>
                </div>
                <div className="project-info">
                  <h3><Link to={project.href} className="project-title-link">{project.title}</Link></h3>
                  <p>{project.category}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="text-center mt-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <Link to="/projects" className="btn btn-primary">View All Projects</Link>
          </motion.div>
        </div>
      </section>

      {/* Arabic intro + FAQ (for Google Arabic searches and AI assistants) */}
      <section className="section home-ar" lang="ar" dir="rtl">
        <div className="container">
          <h2>ايبيك للزجاج والألومنيوم – التجمع الخامس، القاهرة الجديدة</h2>
          <p>{BUSINESS.descriptionAr}</p>
          <ul className="home-ar-services">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>{s.titleAr}</Link>
              </li>
            ))}
          </ul>
          <p>
            للتواصل وطلب معاينة مجانية: <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneLocal}</a> –{' '}
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </p>
        </div>
      </section>

      <section className="section home-faq">
        <div className="container">
          <h2 className="text-center">Frequently Asked Questions</h2>
          {GENERAL_FAQS.map((f) => {
            const ar = /[\u0600-\u06FF]/.test(f.q);
            return (
              <details key={f.q} lang={ar ? 'ar' : 'en'} dir={ar ? 'rtl' : 'ltr'}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            );
          })}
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
            <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default memo(Home);