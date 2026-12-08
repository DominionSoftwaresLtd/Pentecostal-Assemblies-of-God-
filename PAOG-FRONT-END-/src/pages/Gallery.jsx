import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { churchGalleryPhotos } from '../data/galleryData';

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

  // Quietly check for any dynamic admin-uploaded albums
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
            data.map((item) => {
              const resolvedCover = resolveImageUrl(item.coverImage);
              return {
                id: item._id,
                title: item.title,
                date: item.date,
                category: item.category || 'Church Gallery',
                shortCaption: item.shortCaption || '',
                coverImage: resolvedCover,
                photosLink: item.photosLink,
                photos: item.photos && item.photos.length > 0 ? item.photos.map(resolveImageUrl) : [resolvedCover],
              };
            })
          );
        }
      } catch {
        // Static asset gallery renders cleanly if /api/gallery is absent
      }
    };
    fetchDbAlbums();
  }, []);

  // Merge local asset photos with any admin-uploaded photos for unified browsing
  const allPhotos = useMemo(() => {
    const dynamicPhotos = dbAlbums.flatMap((album) =>
      album.photos.map((src, idx) => ({
        id: `${album.id}-${idx}`,
        src,
        alt: `${album.title} — photo ${idx + 1}`,
        title: album.title,
        category: album.category,
        description: album.shortCaption,
      }))
    );

    const staticPhotos = churchGalleryPhotos.map((photo, idx) => ({
      id: photo.id,
      src: photo.src,
      alt: photo.alt,
      title: `PAG Ngungo Assembly — Moment ${idx + 1}`,
      category: 'Ngungo Assembly',
      description: photo.alt,
    }));

    return [...dynamicPhotos, ...staticPhotos];
  }, [dbAlbums]);

  const photoIndexFromUrl = searchParams.get('photo');

  const lightboxState = useMemo(() => {
    if (photoIndexFromUrl === null) return null;
    const idx = parseInt(photoIndexFromUrl, 10);
    if (isNaN(idx) || idx < 0 || idx >= allPhotos.length) return null;
    return {
      item: allPhotos[idx],
      index: idx,
      total: allPhotos.length,
    };
  }, [photoIndexFromUrl, allPhotos]);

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
    const nextIdx = (lightboxState.index + 1) % allPhotos.length;
    setSearchParams({ photo: nextIdx }, { replace: true });
  }, [lightboxState, allPhotos.length, setSearchParams]);

  const prevPhoto = useCallback(() => {
    if (!lightboxState) return;
    const prevIdx = (lightboxState.index - 1 + allPhotos.length) % allPhotos.length;
    setSearchParams({ photo: prevIdx }, { replace: true });
  }, [lightboxState, allPhotos.length, setSearchParams]);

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
      <section className="page-banner gallery-page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '130px', padding: 0 }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.42)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto', padding: '22px 16px' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 6px', lineHeight: 1.15 }}>
              Photo Gallery
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 auto', maxWidth: '680px' }}>
              Moments of worship, fellowship, and ministry across PAG Ngungo Assembly and Mbeere District.
            </p>
          </div>
        </div>
      </section>

      {/* Balanced Masonry Photo Wall */}
      <section className="gallery-grid-section" style={{ padding: '36px 0 64px', background: '#ffffff' }}>
        <div className="container">
          <div className="gallery-masonry">
            {allPhotos.map((photo, index) => (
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
            <div className="gallery-lightbox__image-wrapper">
              <img
                src={lightboxState.item.src}
                alt={lightboxState.item.alt}
                className="gallery-lightbox__img"
              />
            </div>

            <div className="gallery-lightbox__details">
              <div className="gallery-lightbox__header">
                <span className="gallery-lightbox__badge">
                  {lightboxState.item.category}
                </span>
                <span className="gallery-lightbox__counter">
                  {lightboxState.index + 1} of {lightboxState.total}
                </span>
                <a
                  href={lightboxState.item.src}
                  download={`pag-ngungo-photo-${lightboxState.index + 1}.jpg`}
                  className="gallery-lightbox__download"
                  onClick={(e) => e.stopPropagation()}
                >
                  <i className="fas fa-download"></i> Download
                </a>
              </div>
              <h3 className="gallery-lightbox__title">{lightboxState.item.title}</h3>
              <p className="gallery-lightbox__description">
                {lightboxState.item.description}
              </p>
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
