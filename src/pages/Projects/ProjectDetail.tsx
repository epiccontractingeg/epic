import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Seo from '../../seo/Seo';
import { findProject, projectPath, breadcrumbSchema, SITE_URL } from '../../seo/site';
import './Projects.scss';

const ProjectDetail: React.FC = () => {
  const { category, projectId } = useParams<{ category: string; projectId: string }>();
  const project = findProject(category, projectId);

  if (!project) {
    return (
      <div className="project-detail-page">
        <Seo title="Project not found" description="This project could not be found." path="/projects" noindex />
        <div className="container">
          <h1>Project not found</h1>
          <Link to="/projects" className="btn btn-primary">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const path = projectPath(project);
  // Old-style ids (from the former #/ links) move to the clean URL.
  if (projectId !== project.slug) return <Navigate to={path} replace />;
  const kind = project.category === 'residential' ? 'residential' : project.category === 'administrative' ? 'office' : 'commercial';
  const description = `${project.name}: ${kind} glass & aluminum works executed by EPIC Glass & Aluminum, Cairo, Egypt. ${project.images.length ? `${project.images.length} project photos.` : ''} أعمال زجاج وألومنيوم من ايبيك.`;
  const images = project.images.length ? project.images : [project.thumbnail];

  return (
    <motion.div
      className="project-detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Seo
        title={`${project.name} – ${project.categoryLabel} Project`}
        description={description}
        path={path}
        image={project.thumbnail}
        type="article"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: `${project.name} – glass & aluminum works`,
            url: `${SITE_URL}${path}/`,
            genre: `${project.categoryLabel} project`,
            creator: { '@id': `${SITE_URL}/#business` },
            image: images.map((src) => ({ '@type': 'ImageObject', contentUrl: src, caption: project.name })),
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
            { name: project.name, path },
          ]),
        ]}
      />
      <div className="container">
        <motion.div
          className="project-header"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1>{project.name}</h1>
          <span className="category-tag">{project.categoryLabel}</span>
          <p>
            {kind.charAt(0).toUpperCase() + kind.slice(1)} glass and aluminum works by EPIC Glass &amp; Aluminum.{' '}
            <Link to="/services">Our services</Link> · <Link to="/contact">Request a quote</Link>
          </p>
        </motion.div>

        <motion.div
          className="project-gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {project.images.length > 0 ? (
            <div className="images-grid">
              {project.images.map((image: string, index: number) => (
                <motion.div
                  key={index}
                  className="gallery-image"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <img
                    src={image}
                    alt={`${project.name} – glass and aluminum works by EPIC (${index + 1})`}
                    loading={index > 2 ? 'lazy' : 'eager'}
                    decoding="async"
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="no-images">
              <p>No additional images available for this project.</p>
            </div>
          )}
        </motion.div>

        <p className="project-back">
          <Link to="/projects">← All projects</Link>
        </p>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
