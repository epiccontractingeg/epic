import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../../seo/Seo';
import { BUSINESS, SERVICES, getService, breadcrumbSchema, faqSchema, SITE_URL } from '../../seo/site';
import './Services.scss';
import './ServiceDetail.scss';

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getService(slug);
  if (!service) return <Navigate to="/services" replace />;

  const path = `/services/${service.slug}`;
  const faqs = [
    {
      q: `Does EPIC install ${service.title.toLowerCase()} in Cairo?`,
      a: `Yes. EPIC Glass & Aluminum designs, fabricates and installs ${service.title.toLowerCase()} for commercial, administrative and residential projects from our base in New Cairo, across Greater Cairo.`,
    },
    {
      q: `How do I get a quotation for ${service.title.toLowerCase()}?`,
      a: `Call ${BUSINESS.phoneLocal} or email ${BUSINESS.email}. We start with a free site inspection to take accurate measurements, then send a detailed quotation.`,
    },
    {
      q: `هل ايبيك بتنفذ ${service.titleAr}؟`,
      a: `أيوه، ايبيك للزجاج والألومنيوم بتصمم وتصنع وتركب ${service.titleAr} للمشروعات التجارية والإدارية والسكنية في القاهرة الكبرى. للتواصل: ${BUSINESS.phoneLocal}.`,
    },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    alternateName: service.titleAr,
    serviceType: service.title,
    description: `${service.description} ${service.descriptionAr}`,
    url: `${SITE_URL}${path}/`,
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: { '@type': 'Country', name: 'Egypt' },
  };

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="services-page service-detail-page">
      <Seo
        title={`${service.title} in Cairo, Egypt | ${service.titleAr}`}
        description={`${service.title} by EPIC Glass & Aluminum, New Cairo: ${service.features.slice(0, 4).join(', ')}. Design, fabrication & installation. ${service.titleAr} – معاينة مجانية.`}
        path={path}
        keywords={service.keywords}
        jsonLd={[
          serviceSchema,
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path },
          ]),
        ]}
      />

      <section className="page-hero">
        <div className="page-hero-content">
          <h1>
            <span className="highlight">{service.title}</span> in Cairo, Egypt
          </h1>
          <p className="ar" lang="ar" dir="rtl">{service.titleAr}</p>
        </div>
      </section>

      <section className="section service-detail">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/services">Services</Link> / <span>{service.title}</span>
          </nav>

          <div className="service-detail-grid">
            <div className="service-detail-text">
              <h2>{service.title} by EPIC Glass &amp; Aluminum</h2>
              <p>{service.description}</p>
              <p>
                We handle the full scope in-house: site inspection and measurement, shop drawings, fabrication and
                installation by our own crews, for shops, restaurants, offices, banks, villas and residential buildings.
              </p>
              <h3>What we offer</h3>
              <ul className="service-features">
                {service.features.map((f) => (
                  <li key={f}>
                    <i className="fas fa-check" aria-hidden="true"></i> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-detail-text ar" lang="ar" dir="rtl">
              <h2>{service.titleAr} من ايبيك</h2>
              <p>{service.descriptionAr}</p>
              <p>
                بنستلم الشغل كامل: معاينة ورفع مقاسات مجاني، رسومات تنفيذية، تصنيع وتركيب بفرق ايبيك، للمحلات والمطاعم
                والمكاتب والبنوك والفيلات والعمارات في القاهرة الكبرى.
              </p>
              <div className="service-cta">
                <a className="btn btn-primary" href={`tel:${BUSINESS.phone}`}>
                  اتصل الآن {BUSINESS.phoneLocal}
                </a>
                <Link className="btn btn-outline" to="/contact">
                  اطلب عرض سعر
                </Link>
              </div>
            </div>
          </div>

          <div className="service-faq">
            <h2>Frequently asked questions</h2>
            {faqs.map((f) => (
              <details key={f.q} lang={/[\u0600-\u06FF]/.test(f.q) ? 'ar' : 'en'} dir={/[\u0600-\u06FF]/.test(f.q) ? 'rtl' : 'ltr'}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          <div className="service-related">
            <h2>See our work</h2>
            <p>
              Browse <Link to="/projects">our completed projects</Link> for brands such as Starbucks, Krispy Kreme,
              Buffalo Burger, Under Armour and Neil Barrett, or <Link to="/contact">contact us</Link> for a free site
              inspection.
            </p>
            <h3>Other services</h3>
            <ul className="other-services">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>
                    {s.title} <span lang="ar">· {s.titleAr}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
