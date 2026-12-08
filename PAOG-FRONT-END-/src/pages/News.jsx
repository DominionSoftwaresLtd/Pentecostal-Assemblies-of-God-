import React, { useState, useEffect } from 'react';
import PageBanner from '../components/PageBanner';
import newsBannerPhoto from '../assets/galary 12.jpg';

const resolveImageUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:') || url.startsWith('data:')) {
    return url;
  }
  const clean = url.startsWith('/') ? url : `/${url}`;
  const apiUrl = import.meta.env.VITE_API_URL || '';
  return apiUrl ? `${apiUrl.replace(/\/$/, '')}${clean}` : clean;
};

const News = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL
          ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api/news?_t=${Date.now()}`
          : `/api/news?_t=${Date.now()}`;
        const res = await fetch(apiUrl, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          setNewsItems(Array.isArray(data) ? data : []);
        }
      } catch {
        setNewsItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedItem]);

  return (
    <main className="news-page">
      <PageBanner
        title="News & Updates"
        subtitle="Announcements, posters, and church updates from PAG Ngungo Assembly."
        image={newsBannerPhoto}
        position="center 40%"
      />

      <section style={{ padding: '48px 0 72px', background: '#f8fafc', minHeight: '42vh' }}>
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '48px 20px', color: '#64748b' }}>
              Loading announcements...
            </div>
          ) : newsItems.length === 0 ? (
            <div
              style={{
                maxWidth: '580px',
                margin: '12px auto',
                background: '#ffffff',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                padding: '44px 28px',
                textAlign: 'center',
                boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)'
              }}
            >
              <i className="fas fa-newspaper" style={{ fontSize: '2.2rem', color: '#cbd5e1', marginBottom: '12px', display: 'block' }}></i>
              <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: '#0f172a', fontWeight: 700 }}>
                No News Posted Yet
              </h2>
              <p style={{ margin: 0, color: '#64748b', fontSize: '0.94rem', lineHeight: 1.6 }}>
                Check back soon for upcoming announcements, posters, and church updates from PAG Ngungo Assembly.
              </p>
            </div>
          ) : (
            <div className="news-page-grid">
              {newsItems.map((item) => {
                const imgSrc = resolveImageUrl(item.imageUrl);
                return (
                  <article
                    key={item._id}
                    className="news-public-card"
                    onClick={() => setSelectedItem(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedItem(item);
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
                        View Details <i className="fas fa-arrow-right" aria-hidden="true"></i>
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Poster / Article Lightbox Modal */}
      {selectedItem && (
        <div
          className="news-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <div className="news-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="news-modal-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close"
            >
              <i className="fas fa-times"></i>
            </button>

            {resolveImageUrl(selectedItem.imageUrl) && (
              <div className="news-modal-media">
                <img
                  src={resolveImageUrl(selectedItem.imageUrl)}
                  alt={selectedItem.title}
                />
              </div>
            )}

            <div className="news-modal-body">
              <div className="news-public-card__meta" style={{ marginBottom: '8px' }}>
                {selectedItem.category && (
                  <span className="news-public-card__pill">{selectedItem.category}</span>
                )}
                {selectedItem.date && <span>{selectedItem.date}</span>}
              </div>
              <h2 style={{ margin: '0 0 12px', fontSize: '1.4rem', color: '#0f172a', fontWeight: 800 }}>
                {selectedItem.title}
              </h2>
              {(selectedItem.content || selectedItem.summary) && (
                <p style={{ margin: 0, color: '#334155', fontSize: '0.98rem', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                  {selectedItem.content || selectedItem.summary}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default News;
