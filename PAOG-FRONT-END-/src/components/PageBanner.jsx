import React from 'react';
import defaultSanctuaryBg from '../assets/about us.jpg';

/** Shared compact page header banner with tinted sanctuary photo backdrop. */
const PageBanner = ({
  title,
  subtitle,
  image = defaultSanctuaryBg,
  position = 'center 38%',
  className = '',
  children
}) => (
  <section
    className={`page-banner ${className}`.trim()}
    style={{
      backgroundImage: `url(${image})`,
      backgroundSize: 'cover',
      backgroundPosition: position,
      minHeight: '130px',
      padding: 0
    }}
  >
    <div
      className="banner-overlay"
      style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 50, 0.78) 0%, rgba(0, 0, 75, 0.66) 100%)'
      }}
    ></div>
    <div className="container">
      <div
        className="banner-content"
        style={{
          textAlign: 'center',
          maxWidth: '880px',
          margin: '0 auto',
          padding: '22px 16px'
        }}
      >
        <h1
          style={{
            color: '#ffffff',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)',
            margin: '0 0 6px',
            lineHeight: 1.15
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontSize: '0.95rem',
              color: 'rgba(255, 255, 255, 0.94)',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: 1.5
            }}
          >
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </div>
  </section>
);

export default PageBanner;
