import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './CreativeSlider.css';
import bishopPhoto from '../assets/Bishop Clement Simba Overseer.jpg';
import bishopCutout from '../assets/Bishop Clement Simba Cutout.png';

const slides = [
  {
    bgGradient: "linear-gradient(to right, #000045 0%, #000066 32%, #f8fafc 58%, #ffffff 75%, #ffffff 100%)",
    accentColor: "#b45309",
    icon: "fas fa-church",
  },
  {
    bgGradient: "linear-gradient(to right, #000045 0%, #000066 32%, #f0f9ff 58%, #ffffff 75%, #ffffff 100%)",
    accentColor: "#0284c7",
    icon: "fas fa-bible",
  },
  {
    bgGradient: "linear-gradient(to right, #000045 0%, #000066 32%, #fefce8 58%, #ffffff 75%, #ffffff 100%)",
    accentColor: "#b45309",
    icon: "fas fa-sitemap",
  },
  {
    bgGradient: "linear-gradient(to right, #000045 0%, #000066 32%, #fdf2f8 58%, #ffffff 75%, #ffffff 100%)",
    accentColor: "#db2777",
    icon: "fas fa-music",
  },
  {
    bgGradient: "linear-gradient(to right, #000045 0%, #000066 32%, #ecfdf5 58%, #ffffff 75%, #ffffff 100%)",
    accentColor: "#059669",
    icon: "fas fa-hands-holding-child",
  },
  {
    bgGradient: "linear-gradient(to right, #000045 0%, #000066 32%, #fffbeb 58%, #ffffff 75%, #ffffff 100%)",
    accentColor: "#d97706",
    icon: "fas fa-fire",
  },
  {
    bgGradient: "linear-gradient(to right, #000045 0%, #000066 32%, #f0fdf4 58%, #ffffff 75%, #ffffff 100%)",
    accentColor: "#0284c7",
    icon: "fas fa-cross",
  },
];

const HERO_CARDS = [
  {
    id: 'assemblies',
    title: 'District Assemblies',
    link: '/assemblies',
    items: ['Ngungo Headquarters', "Kiamachang'a Assembly", 'Rwika Assembly', 'Kyuso Circuit'],
  },
  {
    id: 'departments',
    title: 'Church Departments',
    link: '/departments',
    items: ['Youth Fellowship', 'Women of Faith', 'Men of Honor', 'Sunday School'],
  },
  {
    id: 'ministries',
    title: 'Church Ministries',
    link: '/ministries',
    items: ['Praise & Worship', 'Instrumentalist Band', 'Sanctuary Choir', 'Intercessory Prayer'],
  },
];

const AUTO_INTERVAL = 8000;

const CreativeSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const autoRef = useRef(null);

  // Synchronized Action Cards Animation
  const [cardOrder, setCardOrder] = useState(HERO_CARDS);
  const [isRolling, setIsRolling] = useState(true);
  const [isShifting, setIsShifting] = useState(false);
  const isCtaHoveredRef = useRef(false);

  useEffect(() => {
    let shiftTimer;
    let cycleInterval;

    const startCycle = () => {
      if (isCtaHoveredRef.current) return;
      setIsRolling(true);

      shiftTimer = setTimeout(() => {
        if (!isCtaHoveredRef.current) {
          setIsShifting(true);
        }
      }, 4800);
    };

    startCycle();
    cycleInterval = setInterval(() => {
      startCycle();
    }, 7300);

    return () => {
      clearInterval(cycleInterval);
      clearTimeout(shiftTimer);
    };
  }, []);

  const handleShiftEnd = (e) => {
    if (e.target === e.currentTarget && e.propertyName === 'transform') {
      setCardOrder((prev) => [prev[1], prev[2], prev[0]]);
      setIsShifting(false);
      setIsRolling(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsRolling(true);
        });
      });
    }
  };

  const startAuto = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTO_INTERVAL);
  };

  useEffect(() => {
    startAuto();
    return () => clearInterval(autoRef.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 1400);
    startAuto();
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 1400);
    startAuto();
  };

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchMove  = (e) => { touchEndX.current  = e.touches[0].clientX; };
  const handleTouchEnd   = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 60) nextSlide();
    if (diff < -60) prevSlide();
  };

  return (
    <section
      className="creative-hero"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="PAG Ngungo Assembly Hero"
    >
      {/* Background gradients with Ken Burns and subtle watermark motifs */}
      {slides.map((slide, i) => (
        <div key={i} className={`hero-bg-slide ${i === currentSlide ? 'active' : ''}`}>
          <div
            className="hero-bg-img"
            style={{
              background: slide.bgGradient,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div className="hero-watermark-icon" style={{ color: slide.accentColor }}>
              <i className={slide.icon}></i>
            </div>
          </div>
          <div className="hero-overlay" />
        </div>
      ))}

      {/* LEFT: Layered Bishop Portrait — Background trees blend softly to white, Bishop stands sharp above */}
      <div className="hero-bishop-full-presence">
        <img
          src={bishopPhoto}
          alt=""
          aria-hidden="true"
          className="hero-bishop-full-img hero-bishop-bg-layer"
        />
        <img
          src={bishopCutout}
          alt="Bishop Rev. Clement Simba - Presiding Bishop & District Overseer"
          className="hero-bishop-full-img hero-bishop-fg-layer"
        />
      </div>

      {/* RIGHT: Flagship Headquarters Identity, Welcome, Prominent CTAs & Rolling Cards */}
      <div className="hero-wording-showcase">
        <div className="hero-text-card active">
          <h1 className="hero-title">
            <span className="hero-title-main">
              PENTECOSTAL ASSEMBLIES OF GOD
            </span>
            <span className="hero-title-sub">
              Ngungo Assembly &mdash; Mbeere Headquarters
            </span>
          </h1>

          <p className="hero-desc">
            A welcoming, Spirit-filled church family committed to sound biblical
            teaching, transformative worship, and discipleship &mdash; presiding
            over 8 Mbeere District assemblies and Kyuso Circuit under Bishop
            Rev. Clement Simba.
          </p>

          {/* Prominent Welcoming Actions */}
          <div className="hero-primary-actions">
            <Link to="/contact" className="hero-welcome-btn hero-welcome-primary">
              Plan Your Visit
            </Link>
            <Link to="/programs" className="hero-welcome-btn hero-welcome-secondary">
              Order of Services
            </Link>
          </div>

          {/* Synchronized Rolling Action Cards */}
          <div
            className={`hero-cta-wrapper ${isShifting ? 'shifting-pad' : ''}`}
            onMouseEnter={() => { isCtaHoveredRef.current = true; }}
            onMouseLeave={() => { isCtaHoveredRef.current = false; }}
          >
            <div
              className={`hero-cta-track ${isShifting ? 'shifting' : ''}`}
              onTransitionEnd={handleShiftEnd}
            >
              {[0, 1, 2, 3].map((slotIdx) => {
                const card = slotIdx === 3 ? cardOrder[0] : cardOrder[slotIdx];
                return (
                  <div key={`cta-slot-${slotIdx}`} className="hero-cta-item">
                    <Link to={card.link} className="hero-creative-card">
                      <span className="hero-card-title">{card.title}</span>
                      <div className="hero-card-roller">
                        <div className={`hero-card-roll-track ${isRolling ? 'rolling' : ''}`}>
                          {[...card.items, card.items[0]].map((subItem, sIdx) => (
                            <div key={sIdx} className="hero-card-roll-item">
                              {subItem}
                            </div>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreativeSlider;
