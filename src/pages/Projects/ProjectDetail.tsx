import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Projects.scss';

import projectData from '../../data.json';


const ProjectDetail: React.FC = () => {
  const { category, projectId } = useParams<{ category: string; projectId: string }>();
  const navigate = useNavigate();

  // Find the project
  const project = React.useMemo(() => {
    if (!category || !projectId) return null;

    const categoryData = (projectData as any)[category.toLowerCase()];
    if (!categoryData) return null;

    // Find the project by matching the id
    for (const [title, data] of Object.entries(categoryData)) {
      const id = `${category.toLowerCase()}-${title.replace(/\s+/g, '-').toLowerCase()}`;
      if (id === projectId) {
        return {
          category: category.charAt(0).toUpperCase() + category.slice(1),
          title,
          thumbnail: (data as any).thumbnail,
          images: (data as any).images || []
        };
      }
    }
    return null;
  }, [category, projectId]);

  if (!project) {
    return (
      <div className="project-detail-page">
        <div className="container">
          <h1>Project not found</h1>
          <button onClick={() => navigate('/projects')} className="btn btn-primary">
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="project-detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="container">
        {/* Project Header */}
        <motion.div
          className="project-header"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1>{project.title}</h1>
          <span className="category-tag">{project.category}</span>
        </motion.div>

        {/* Project Images Gallery */}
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
                  <img src={image} alt={`${project.title} - Image ${index + 1}`} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="no-images">
              <p>No additional images available for this project.</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
