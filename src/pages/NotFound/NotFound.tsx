import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../seo/Seo';
import '../Services/Services.scss';

const NotFound: React.FC = () => (
  <div className="services-page">
    <Seo title="Page not found" description="This page does not exist or has moved." path="/404" noindex />
    <section className="page-hero">
      <div className="page-hero-content">
        <h1>Page <span className="highlight">not found</span></h1>
        <p>This page does not exist or has moved.</p>
        <p lang="ar" dir="rtl">الصفحة دي مش موجودة أو اتنقلت.</p>
      </div>
    </section>
    <section className="section">
      <div className="container text-center">
        <Link to="/" className="btn btn-primary">Home</Link>{' '}
        <Link to="/projects" className="btn btn-outline">Projects</Link>{' '}
        <Link to="/contact" className="btn btn-outline">Contact Us</Link>
      </div>
    </section>
  </div>
);

export default NotFound;
