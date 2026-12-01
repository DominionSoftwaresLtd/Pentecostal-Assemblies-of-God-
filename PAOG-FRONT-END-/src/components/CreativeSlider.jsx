import React from 'react';
import { Link } from 'react-router-dom';
import './CreativeSlider.css';
import bishopPhoto from '../assets/Bishop Clement Simba Overseer.jpg';

const MINISTRY_GATEWAYS = [
  {
    title: 'Church Departments',
    subtitle: 'Women, Men, Youth & Sunday School',
    link: '/departments',
  },
  {
    title: 'Sanctuary Ministries',
    subtitle: 'Worship, Band, Choir & Ushering',
    link: '/ministries',
  },
  {
    title: 'District Assemblies',
    subtitle: '8 Mbeere & 3 Kyuso Assemblies',
    link: '/assemblies',
  },
];

const CreativeSlider = () => {
  return (
    <section
      className="creative-hero"
      aria-label="Pentecostal Assemblies of God - Ngungo Assembly Hero"
    >
      <div className="container hero-container">
        <div className="hero-editorial-grid">
          {/* LEFT: Dignified Framed Portrait */}
          <div className="hero-portrait-col">
            <figure className="hero-portrait-frame">
              <img
                src={bishopPhoto}
                alt="Bishop Rev. Clement Simba — Presiding Bishop and District Overseer"
                className="hero-portrait-img"
              />
              <figcaption className="hero-portrait-caption">
                <span className="hero-portrait-role">
                  Presiding Bishop &amp; District Overseer
                </span>
                <strong className="hero-portrait-name">
                  Bishop Rev. Clement Simba
                </strong>
              </figcaption>
            </figure>
          </div>

          {/* RIGHT: Clear Identity, Welcome & Next Steps */}
          <div className="hero-content-col">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line" aria-hidden="true" />
              <span className="hero-eyebrow-text">
                Mbeere District Headquarters &bull; Ngungo
              </span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-main">
                PENTECOSTAL ASSEMBLIES OF GOD
              </span>
              <span className="hero-title-sub">
                Ngungo Assembly &mdash; A Home of Faith &amp; Fellowship
              </span>
            </h1>

            <p className="hero-desc">
              A welcoming, Spirit-filled church family committed to sound biblical
              teaching, transformative worship, fervent prayer, and community
              discipleship &mdash; serving as the apostolic headquarters for 8
              Mbeere District assemblies and Kyuso Circuit, Kitui County.
            </p>

            {/* Primary & Secondary Welcoming Actions */}
            <div className="hero-actions-row">
              <Link to="/contact" className="hero-btn-primary">
                Plan Your Visit
              </Link>
              <Link to="/assemblies" className="hero-btn-secondary">
                Explore Our Assemblies
              </Link>
              <Link to="/programs" className="hero-btn-link">
                Service Times <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Clean, Spacious Ministry & Fellowship Directory */}
            <div className="hero-directory-grid">
              {MINISTRY_GATEWAYS.map((item) => (
                <Link
                  key={item.link}
                  to={item.link}
                  className="hero-directory-card"
                >
                  <span className="hero-dir-title">{item.title}</span>
                  <span className="hero-dir-sub">{item.subtitle}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreativeSlider;
