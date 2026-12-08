import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { churchGalleryPhotos } from '../data/galleryData';
import galleryBannerPhoto from '../assets/galary 13.jpg';
import PageBanner from '../components/PageBanner';

// Helper to resolve image paths across all devices & hosts
const resolveImageUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:') || url.startsWith('data:')) {
    return url;
  }
  const apiUrl = import.meta.env.VITE_API_URL || '';
  return apiUrl ? `${apiUrl.replace(/\/$/, '')}${url.startsWith('/') ? '' : '/'}${url}` : url;
};

const Gallery = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [dbAlbums, setDbAlbums] = useState([]);

  // Fetch admin-published photo albums (Google Photos / Drive links)
  useEffect(() => {
    const fetchDbAlbums = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL
          ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api/gallery?_t=${Date.now()}`
          : `/api/gallery?_t=${Date.now()}`;
        const res = await fetch(apiUrl, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setDbAlbums(
            data.map((item) => ({
              id: item._id,
              title: item.title,
              date: item.date || '',
              category: item.category || 'Album',
              coverImage: resolveImageUrl(item.coverImage) || churchGalleryPhotos[0]?.src || galleryBannerPhoto,
              photosLink: item.photosLink || ''
            }))
          );
        }
      } catch {
        // Static photo wall remains available
      }
    };
    fetchDbAlbums();
  }, []);

  const staticPhotos = useMemo(
    () =>
      churchGalleryPhotos.map((photo, idx) => ({
        id: photo.id,
        src: photo.src,
        alt: photo.alt,
        title: `PAG Ngungo Assembly — Photo ${idx + 1}`
      })),
    []
  );

  const photoIndexFromUrl = searchParams.get('photo');

  const lightboxState = useMemo(() => {
    if (photoIndexFromUrl === null) return null;
    const idx = parseInt(photoIndexFromUrl, 10);
    if (isNaN(idx) || idx < 0 || idx >= staticPhotos.length) return null;
    return {
      item: staticPhotos[idx],
      index: idx,
      total: staticPhotos.length
    };
  }, [photoIndexFromUrl, staticPhotos]);

  const openPhoto = (index) => {
    setSearchParams({ photo: index });
  };

  const closeLightbox = useCallback(() => {
    if (searchParams.has('photo')) {
      window.history.back();
    } else {
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const nextPhoto = useCallback(() => {
    if (!lightboxState) return;
    const nextIdx = (lightboxState.index + 1) % staticPhotos.length;
    setSearchParams({ photo: nextIdx }, { replace: true });
  }, [lightboxState, staticPhotos.length, setSearchParams]);

  const prevPhoto = useCallback(() => {
    if (!lightboxState) return;
    const prevIdx = (lightboxState.index - 1 + staticPhotos.length) % staticPhotos.length;
    setSearchParams({ photo: prevIdx }, { replace: true });
  }, [lightboxState, staticPhotos.length, setSearchParams]);

  useEffect(() => {
    if (!lightboxState) {
      document.body.style.overflow = 'unset';
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxState, closeLightbox, nextPhoto, prevPhoto]);

  return (
    <main className="gallery-page">
      {/* Compact Page Banner */}
      <PageBanner
        title="Photo Gallery"
        subtitle="Worship, fellowship, and ministry at PAG Ngungo Assembly."
        image={galleryBannerPhoto}
        position="center 45%"
      />

      {/* Clickable Photo Album Cards (Google Photos / External Albums) */}
      {dbAlbums.length > 0 && (
        <section style={{ padding: '36px 0 12px', background: '#ffffff' }}>
          <div className="container">
            <h2 style={{ margin: '0 0 18px', fontSize: '1.3rem', fontWeight: 700, color: '#0f172a' }}>
              Photo Albums
            </h2>

            <div className="gallery-albums-grid">
              {dbAlbums.map((album) => (
                <a
                  key={album.id}
                  href={album.photosLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gallery-album-card"
                >
                  <div className="gallery-album-card__thumb">
                    <img
                      src={album.coverImage}
                      alt={album.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = galleryBannerPhoto;
                      }}
                    />
                    <span className="gallery-album-card__badge">{album.category}</span>
                    <span className="gallery-album-card__ext" aria-hidden="true">
                      <i className="fas fa-external-link-alt"></i>
                    </span>
                  </div>

                  <div className="gallery-album-card__body">
                    <h3 className="gallery-album-card__title">{album.title}</h3>
                    {album.date && <p className="gallery-album-card__date">{album.date}</p>}
                    <span className="gallery-album-card__cta">
                      View Photos <i className="fas fa-arrow-right" aria-hidden="true"></i>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Balanced Masonry Photo Wall */}
      <section className="gallery-grid-section" style={{ padding: '32px 0 64px', background: '#ffffff' }}>
        <div className="container">
          {dbAlbums.length > 0 && (
            <h2 style={{ margin: '0 0 18px', fontSize: '1.3rem', fontWeight: 700, color: '#0f172a' }}>
              Assembly Highlights
            </h2>
          )}
          <div className="gallery-masonry">
            {staticPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="gallery-masonry-item"
                onClick={() => openPhoto(index)}
                role="button"
                tabIndex={0}
                aria-label={`View ${photo.alt}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openPhoto(index);
                  }
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={index < 6 ? 'eager' : 'lazy'}
                />
                <span className="gallery-masonry-zoom" aria-hidden="true">
                  <i className="fas fa-expand-alt"></i>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {lightboxState && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxState.item.title}
          onClick={closeLightbox}
        >
          <div className="gallery-lightbox__backdrop"></div>

          <button
            className="gallery-lightbox__close"
            onClick={closeLightbox}
            aria-label="Close modal"
          >
            <i className="fas fa-times" aria-hidden="true"></i>
          </button>

          <button
            className="gallery-lightbox__nav gallery-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            aria-label="Previous photo"
          >
            <i className="fas fa-chevron-left" aria-hidden="true"></i>
          </button>

          <div
            className="gallery-lightbox__container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gallery-lightbox__image-wrapper" style={{ maxHeight: '88vh' }}>
              <img
                src={lightboxState.item.src}
                alt={lightboxState.item.alt}
                className="gallery-lightbox__img"
              />
            </div>
          </div>

          <button
            className="gallery-lightbox__nav gallery-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            aria-label="Next photo"
          >
            <i className="fas fa-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      )}
    </main>
  );
};

export default Gallery;
