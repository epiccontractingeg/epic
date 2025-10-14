import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './Projects.scss';

// Import project data
import projectData from '../../data.json';

const Projects: React.FC = () => {
  const navigate = useNavigate();
  // Animation variants - optimized for performance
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

  const fadeInVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1
    },
    exit: { opacity: 0 }
  };

  // Project categories
  const categories = [
    'All',
    'Administrative',
    'Commercial',
    'Residential'
  ];
  
  // Transform project data into flat array
  const projects = React.useMemo(() => {
    const transformedProjects: any[] = [];
    Object.entries(projectData).forEach(([category, projectsObj]: [string, any]) => {
      Object.entries(projectsObj).forEach(([title, projectData]: [string, any]) => {
        transformedProjects.push({
          id: `${category}-${title.replace(/\s+/g, '-').toLowerCase()}`,
          category: category.charAt(0).toUpperCase() + category.slice(1),
          title: title.charAt(0).toUpperCase() + title.slice(1),
          thumbnail: projectData.thumbnail,
          images: projectData.images || []
        });
      });
    });
    return transformedProjects;
  }, []);
  
  // State for active category filter
  const [activeCategory, setActiveCategory] = React.useState('All');
  
  // Filtered projects based on active category
  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <motion.div 
      className="projects-page"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <motion.h1 variants={itemVariants}>
            Our <span className="highlight">Projects</span>
          </motion.h1>
          <motion.p variants={itemVariants}>
            Explore our portfolio of innovative glass and aluminum solutions for commercial and residential projects.
          </motion.p>
        </div>
      </section>
      
      {/* Projects Gallery */}
      <section className="projects-gallery section-padding">
        <div className="container">
          <motion.div className="section-header text-center" variants={itemVariants}>
            <h2>Featured Projects</h2>
            <p>Browse our collection of completed projects showcasing our expertise in glass and aluminum solutions.</p>
          </motion.div>
          
          {/* Filter Categories */}
          <motion.div className="filter-categories" variants={itemVariants}>
            <ul>
              {categories.map((category, index) => (
                <li key={index}>
                  <button 
                    className={activeCategory === category ? 'active' : ''}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Projects Grid */}
          <motion.div 
            className="projects-grid"
            variants={fadeInVariants}
          >
            {filteredProjects.map((project) => (
              <motion.div 
                className="project-card"
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                onClick={() => navigate(`/epic/projects/${project.category.toLowerCase()}/${project.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="project-image">
                  <img src={project.thumbnail} alt={project.title} />
                  <div className="project-overlay">
                    <button className="btn-view" onClick={(e) => { e.stopPropagation(); navigate(`/epic/projects/${project.category.toLowerCase()}/${project.id}`); }}>View Project</button>
                  </div>
                  <span className="category-tag">{project.category}</span>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Project Statistics */}
      <section className="project-stats section-padding">
        <div className="container">
          <motion.div className="section-header text-center" variants={itemVariants}>
            <h2>Project <span className="highlight">Statistics</span></h2>
            <p>Our track record of excellence across different project types</p>
          </motion.div>
          
          <motion.div className="stats-container" variants={fadeInVariants}>
            <div className="stat-item">
              <div className="stat-number">450+</div>
              <div className="stat-label">Total Projects</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">200+</div>
              <div className="stat-label">Satisfied Clients</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">17,000+</div>
              <div className="stat-label">Square Meters Installed Annually</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">90%</div>
              <div className="stat-label">On-Time Delivery Rate</div>
            </div>
          </motion.div>
          
          <motion.div className="project-distribution" variants={fadeInVariants}>
            <h3>Project Distribution</h3>
            <div className="distribution-grid">
              <div className="distribution-item">
                <div className="distribution-bar" style={{ '--percentage': '46%' } as React.CSSProperties}></div>
                <div className="distribution-label">Commercial (46%)</div>
              </div>
              
              <div className="distribution-item">
                <div className="distribution-bar" style={{ '--percentage': '31%' } as React.CSSProperties}></div>
                <div className="distribution-label">Residential (31%)</div>
              </div>
              
              <div className="distribution-item">
                <div className="distribution-bar" style={{ '--percentage': '23%' } as React.CSSProperties}></div>
                <div className="distribution-label">Administrative (23%)</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Project Process */}
      <section className="project-process section-padding bg-light">
        <div className="container">
          <motion.div className="section-header text-center" variants={itemVariants}>
            <h2>Our Project Process</h2>
            <p>How we bring your glass and aluminum projects to life from concept to completion.</p>
          </motion.div>
          
          <motion.div className="process-steps" variants={fadeInVariants}>
            <div className="process-step">
              <div className="step-number">01</div>
              <h3>Consultation</h3>
              <p>We meet to discuss your vision, requirements, and project specifications.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">02</div>
              <h3>Design</h3>
              <p>Our team creates detailed designs and 3D renderings of your project.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">03</div>
              <h3>Engineering</h3>
              <p>We engineer solutions that meet structural requirements and building codes.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">04</div>
              <h3>Fabrication</h3>
              <p>Materials are precision-cut and prepared in our state-of-the-art facility.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">05</div>
              <h3>Installation</h3>
              <p>Our expert team installs your glass and aluminum elements with precision.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">06</div>
              <h3>Completion</h3>
              <p>Final inspections ensure everything meets our high quality standards.</p>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta section-padding">
        <div className="container">
          <motion.div className="cta-content" variants={itemVariants}>
            <h2>Ready to Start Your Project?</h2>
            <p>Contact us today to discuss your glass and aluminum project requirements.</p>
            <button className="btn btn-primary">Get in Touch</button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default memo(Projects);