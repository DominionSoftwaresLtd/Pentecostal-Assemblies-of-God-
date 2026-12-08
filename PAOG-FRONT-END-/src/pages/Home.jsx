import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CreativeSlider from '../components/CreativeSlider';
import logoImg from '../assets/logo ngungo.png';
import bishopPhoto from '../assets/Bishop Clement Simba Overseer.jpg';

const resolveNewsImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:') || url.startsWith('data:')) {
        return url;
    }
    const clean = url.startsWith('/') ? url : `/${url}`;
    const apiUrl = import.meta.env.VITE_API_URL || '';
    return apiUrl ? `${apiUrl.replace(/\/$/, '')}${clean}` : clean;
};

const Home = () => {
    // Testimonials Slider State
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [latestNews, setLatestNews] = useState([]);
    const [selectedNews, setSelectedNews] = useState(null);

    const testimonials = [
        { quote: "Worshipping at Pentecostal Assemblies of God - Ngungo Assembly has brought tremendous spiritual growth and unity to our family. The preaching is biblical, anointed, and life-changing.", author: "Elder Patrick Kinyua", location: "Ngungo Assembly", initials: "PK", color: "#e67e22" },
        { quote: "The Youth Department every Saturday from 4:00 PM to 6:00 PM has provided a space where we discover our God-given musical talents, study Scripture, and fellowship in Christ.", author: "Mary Mwende", location: "Mbeere District", initials: "MM", color: "#2980b9" },
        { quote: "As the headquarter church for Mbeere District, Ngungo Assembly brings all regional assemblies together in unity, revival, and spiritual leadership under Bishop Clement Simba.", author: "Deacon Samuel Mutisya", location: "Kyuso Circuit", initials: "SM", color: "#27ae60" }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    useEffect(() => {
        const fetchLatestNews = async () => {
            try {
                const apiUrl = import.meta.env.VITE_API_URL
                    ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api/news?_t=${Date.now()}`
                    : `/api/news?_t=${Date.now()}`;
                const res = await fetch(apiUrl, { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    if (Array.isArray(data)) setLatestNews(data.slice(0, 3));
                }
            } catch {
                // Gracefully omit Latest News strip if offline
            }
        };
        fetchLatestNews();
    }, []);

    return (
        <main>
            <CreativeSlider />

            {/* Impact Ticker */}
            <div className="impact-ticker">
                <div className="ticker-wrap">
                    <div className="ticker-label">PAG NGUNGO</div>
                    <div className="ticker-track">
                        {[0, 1, 2].map(i => (
                            <React.Fragment key={i}>
                                <div className="ticker-item">Mbeere District Headquarters</div>
                                <div className="ticker-item">Sunday School &amp; English: 8:00 AM – 10:00 AM</div>
                                <div className="ticker-item">Main Service: 10:30 AM – 1:30 PM</div>
                                <div className="ticker-item">Friday Revival Fellowship: 7:00 PM – 9:00 PM</div>
                                <div className="ticker-item">Youth Fellowship: Saturday 4:00 PM – 6:00 PM</div>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            {/* Latest News & Posters — right below the hero carousel */}
            {latestNews.length > 0 && (
                <section className="home-news-section">
                    <div className="container">
                        <div className="home-news-header">
                            <div>
                                <span className="worship-schedule-eyebrow">Latest News</span>
                                <h2 className="home-news-heading">Announcements &amp; Updates</h2>
                            </div>
                            <Link to="/news" className="home-news-all-link">
                                All News &amp; Updates <i className="fas fa-arrow-right" aria-hidden="true"></i>
                            </Link>
                        </div>

                        {latestNews.length === 1 ? (
                            <div
                                className={`home-news-featured ${!resolveNewsImageUrl(latestNews[0].imageUrl) ? 'home-news-featured--text' : ''}`}
                                onClick={() => setSelectedNews(latestNews[0])}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedNews(latestNews[0]);
                                    }
                                }}
                            >
                                {resolveNewsImageUrl(latestNews[0].imageUrl) && (
                                    <div className="home-news-featured__media">
                                        <img
                                            src={resolveNewsImageUrl(latestNews[0].imageUrl)}
                                            alt={latestNews[0].title}
                                        />
                                    </div>
                                )}
                                <div className="home-news-featured__body">
                                    <div className="news-public-card__meta">
                                        {latestNews[0].category && (
                                            <span className="news-public-card__pill">{latestNews[0].category}</span>
                                        )}
                                        {latestNews[0].date && <span>{latestNews[0].date}</span>}
                                    </div>
                                    <h3 className="home-news-featured__title">{latestNews[0].title}</h3>
                                    {(latestNews[0].summary || latestNews[0].content) && (
                                        <p className="home-news-featured__text">
                                            {latestNews[0].summary || latestNews[0].content}
                                        </p>
                                    )}
                                    <div className="home-news-featured__actions">
                                        <span className="news-public-card__cta">
                                            View Full Poster &amp; Details <i className="fas fa-expand-alt" aria-hidden="true"></i>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="home-news-grid">
                                {latestNews.map((item) => {
                                    const imgSrc = resolveNewsImageUrl(item.imageUrl);
                                    return (
                                        <article
                                            key={item._id}
                                            className="news-public-card"
                                            onClick={() => setSelectedNews(item)}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    setSelectedNews(item);
                                                }
                                            }}
                                        >
                                            {imgSrc && (
                                                <div className="news-public-card__media">
                                                    <img src={imgSrc} alt={item.title} />
                                                    {item.category && (
                                                        <span className="news-public-card__badge">{item.category}</span>
                                                    )}
                                                </div>
                                            )}
                                            <div className="news-public-card__body">
                                                <div className="news-public-card__meta">
                                                    {!imgSrc && item.category && (
                                                        <span className="news-public-card__pill">{item.category}</span>
                                                    )}
                                                    {item.date && <span>{item.date}</span>}
                                                </div>
                                                <h3 className="news-public-card__title">{item.title}</h3>
                                                {(item.summary || item.content) && (
                                                    <p className="news-public-card__text">{item.summary || item.content}</p>
                                                )}
                                                <span className="news-public-card__cta">
                                                    Read More <i className="fas fa-arrow-right" aria-hidden="true"></i>
                                                </span>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {selectedNews && (
                <div
                    className="news-modal-backdrop"
                    role="dialog"
                    aria-modal="true"
                    onClick={() => setSelectedNews(null)}
                >
                    <div className="news-modal-card" onClick={(e) => e.stopPropagation()}>
                        <button
                            className="news-modal-close"
                            onClick={() => setSelectedNews(null)}
                            aria-label="Close"
                        >
                            <i className="fas fa-times"></i>
                        </button>
                        {resolveNewsImageUrl(selectedNews.imageUrl) && (
                            <div className="news-modal-media">
                                <img src={resolveNewsImageUrl(selectedNews.imageUrl)} alt={selectedNews.title} />
                            </div>
                        )}
                        <div className="news-modal-body">
                            <div className="news-public-card__meta" style={{ marginBottom: '8px' }}>
                                {selectedNews.category && (
                                    <span className="news-public-card__pill">{selectedNews.category}</span>
                                )}
                                {selectedNews.date && <span>{selectedNews.date}</span>}
                            </div>
                            <h2 style={{ margin: '0 0 12px', fontSize: '1.35rem', color: '#0f172a', fontWeight: 800 }}>
                                {selectedNews.title}
                            </h2>
                            {(selectedNews.content || selectedNews.summary) && (
                                <p style={{ margin: 0, color: '#334155', fontSize: '0.96rem', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                                    {selectedNews.content || selectedNews.summary}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Ministry Structure - Tree Diagram */}
            <section className="ministry-structure-tree">
                <div className="container org-tree-container">
                    <div className="org-tree">
                        <ul>
                            <li>
                                <Link to="/assemblies" className="org-node org-node-root">
                                    PAG Ngungo Assembly — Mbeere District HQ
                                </Link>
                                <ul>
                                    <li><Link to="/assemblies" className="org-node">Kiamachang'a</Link></li>
                                    <li><Link to="/assemblies" className="org-node">Rwika</Link></li>
                                    <li><Link to="/assemblies" className="org-node">Kathera</Link></li>
                                    <li><Link to="/assemblies" className="org-node">Ngangari</Link></li>
                                    <li><Link to="/assemblies" className="org-node">Mugaari</Link></li>
                                    <li><Link to="/assemblies" className="org-node">Muumoni</Link></li>
                                    <li><Link to="/assemblies" className="org-node">Gikuru</Link></li>
                                    <li><Link to="/assemblies" className="org-node">Marisi</Link></li>
                                    <li><Link to="/assemblies" className="org-node">Matooni</Link></li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            
            {/* Natural, Professionally Squared Worship Schedule */}
            <section className="worship-schedule-section">
                <div className="container">
                    <div className="worship-schedule-header">
                        <span className="worship-schedule-eyebrow">Service Times</span>
                        <h2 className="worship-schedule-title">Weekly Worship Schedule</h2>
                    </div>

                    <div className="worship-schedule-grid">
                        {/* Sunday School */}
                        <div className="worship-card">
                            <span className="worship-card-day">Sunday</span>
                            <h3 className="worship-card-name">Sunday School</h3>
                            <div className="worship-card-time">8:00 AM – 10:00 AM</div>
                            <span className="worship-card-pill">All Ages</span>
                        </div>

                        {/* English Service */}
                        <div className="worship-card">
                            <span className="worship-card-day">Sunday</span>
                            <h3 className="worship-card-name">English Service</h3>
                            <div className="worship-card-time">8:00 AM – 10:00 AM</div>
                            <span className="worship-card-pill">Morning Worship</span>
                        </div>

                        {/* Main Service */}
                        <div className="worship-card worship-card-featured">
                            <span className="worship-card-day">Sunday • Main</span>
                            <h3 className="worship-card-name">Main Service</h3>
                            <div className="worship-card-time">10:30 AM – 1:30 PM</div>
                            <span className="worship-card-pill">Bishop Clement Simba</span>
                        </div>

                        {/* Friday Fellowship */}
                        <div className="worship-card">
                            <span className="worship-card-day">Friday</span>
                            <h3 className="worship-card-name">Friday Fellowship</h3>
                            <div className="worship-card-time">7:00 PM – 9:00 PM</div>
                            <span className="worship-card-pill">Prayer &amp; Revival</span>
                        </div>

                        {/* Youth Fellowship */}
                        <div className="worship-card">
                            <span className="worship-card-day">Saturday</span>
                            <h3 className="worship-card-name">Youth Fellowship</h3>
                            <div className="worship-card-time">4:00 PM – 6:00 PM</div>
                            <span className="worship-card-pill">Teens &amp; Young Adults</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section — Dignified Pastoral Redesign */}
            <section className="about-section-v2">
                <div className="container">
                    <div className="about-v2-grid">
                        <div className="about-v2-text-side">
                            <span className="about-v2-eyebrow-text">Pentecostal Assemblies of God</span>
                            <h2 className="about-v2-heading-modern">
                                Welcome to <em>Ngungo Assembly</em>
                            </h2>
                            <p className="about-v2-desc-modern">
                                Rooted in the Holy Spirit and sound biblical doctrine, PAG Ngungo Assembly serves as the district headquarters and spiritual covering for Pentecostal Assemblies of God across Mbeere District and Kyuso Circuit.
                            </p>
                            <p className="about-v2-desc-modern">
                                Under the apostolic leadership of Bishop Rev. Clement Simba, our fellowship is dedicated to transformative worship, fervent prayer, compassionate outreach, and raising mature disciples of Jesus Christ.
                            </p>

                            <div className="about-v2-pillars-grid">
                                <div className="about-v2-pillar-item">
                                    <span className="about-v2-pillar-title">Biblical Truth</span>
                                </div>
                                <div className="about-v2-pillar-item">
                                    <span className="about-v2-pillar-title">Spirit-Filled</span>
                                </div>
                                <div className="about-v2-pillar-item">
                                    <span className="about-v2-pillar-title">United Family</span>
                                </div>
                            </div>

                            <div className="about-v2-actions">
                                <Link to="/about" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '4px', fontWeight: 700 }}>
                                    Learn More About Us <i className="fas fa-arrow-right"></i>
                                </Link>
                                <Link to="/assemblies" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 22px', borderRadius: '4px', fontWeight: 700 }}>
                                    District Assemblies
                                </Link>
                            </div>
                        </div>

                        <div className="about-v2-photo-side">
                            <div className="about-pastoral-card">
                                <div className="about-pastoral-top">
                                    <img
                                        src={bishopPhoto}
                                        alt="Bishop Rev. Clement Simba"
                                        className="about-pastoral-avatar"
                                    />
                                    <div>
                                        <span className="about-pastoral-badge">Pastoral Leadership</span>
                                        <h3 className="about-pastoral-name">Bishop Rev. Clement Simba</h3>
                                        <p className="about-pastoral-title">District Overseer • Mbeere District</p>
                                    </div>
                                </div>

                                <div className="about-pastoral-quote">
                                    <p>
                                        "We welcome you to fellowship with us in Spirit and Truth. Here, lives are transformed by the Gospel, families are anchored in faith, and the name of the Lord is exalted."
                                    </p>
                                </div>

                                <div className="about-pastoral-footer">
                                    <div className="about-pastoral-role">
                                        <span>Seat of District Administration</span>
                                    </div>
                                    <Link to="/leadership" className="about-pastoral-link">
                                        Meet Leadership <i className="fas fa-chevron-right" style={{ fontSize: '0.75rem' }}></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision / Mission — Redesigned */}
            <section className="vision-mission-v2">
                <div className="container">
                    <div className="vm-v2-header">
                        <p className="vm-v2-verse">"Go into all the world and preach the gospel to all creation." — Mark 16:15 (NIV)</p>
                        <h2 className="vm-v2-title">Our <span>Calling</span> &amp; Governance</h2>
                    </div>
                    <div className="vm-v2-list">
                        <div className="vm-v2-list-item">
                            <div className="vm-v2-list-icon"><i className="fas fa-eye"></i></div>
                            <div className="vm-v2-list-content">
                                <h3>Our Vision</h3>
                                <p>To be a vibrant, Spirit-filled church glorifying God, building mature disciples, and establishing thriving assemblies that impact communities throughout Mbeere District and beyond.</p>
                            </div>
                        </div>
                        <div className="vm-v2-list-item">
                            <div className="vm-v2-list-icon"><i className="fas fa-bullseye"></i></div>
                            <div className="vm-v2-list-content">
                                <h3>Our Mission</h3>
                                <p>To advance the Kingdom of God through passionate evangelism, holistic discipleship, church planting, compassionate service, and exemplary pastoral leadership.</p>
                            </div>
                        </div>
                        <div className="vm-v2-list-item">
                            <div className="vm-v2-list-icon"><i className="fas fa-heart"></i></div>
                            <div className="vm-v2-list-content">
                                <h3>District Headquarter Role</h3>
                                <p>Providing administrative leadership, spiritual covering, and mutual fellowship under Bishop Rev. Clement Simba and the District Executive for all 8 Mbeere assemblies and Kyuso circuit.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials-section section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Testimonies</span>
                        <h2 className="section-title">Lives Transformed</h2>
                    </div>
                    <div className="testimonials-slider">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className={`testimonial-card ${index === currentTestimonial ? 'active' : ''}`}>
                                <div className="testimonial-content">
                                    <div className="quote-icon"><i className="fas fa-quote-left"></i></div>
                                    <p>"{testimonial.quote}"</p>
                                </div>
                                <div className="testimonial-author">
                                    <div className="author-image" style={{ background: `linear-gradient(135deg, ${testimonial.color}dd, ${testimonial.color}99)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.1rem', fontFamily: 'Poppins, sans-serif', letterSpacing: '0.5px' }}>
                                        {testimonial.initials}
                                    </div>
                                    <div className="author-info">
                                        <h4>{testimonial.author}</h4>
                                        <span>{testimonial.location}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="testimonial-dots">
                        {testimonials.map((_, index) => (
                            <div key={index} className={`dot ${index === currentTestimonial ? 'active' : ''}`} onClick={() => setCurrentTestimonial(index)}></div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section - Giving & Stewardship */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <span className="cta-badge">Giving &amp; Stewardship</span>
                        <h2>Support God's Work &amp; District Growth</h2>
                        <p style={{ fontSize: '1.2rem', margin: '10px 0 6px', fontWeight: 600 }}>
                            M-Pesa Paybill: <strong style={{ color: '#fff', textDecoration: 'underline' }}>4136387</strong> &bull; Account: <strong style={{ color: '#fff' }}>YOUR NAME</strong>
                        </p>
                        <p style={{ fontSize: '0.95rem', opacity: 0.9, maxWidth: '680px', margin: '0 auto' }}>
                            Your faithful tithes, offerings, and building gifts empower the work of God at Ngungo Assembly and across all Mbeere District sister assemblies. Overseer: Bishop Rev Clement Simba &bull; P.O. Box 213-60113 Kiritiri, Mbeere &bull; Tel: 0720140213
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
