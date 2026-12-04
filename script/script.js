document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Full-Screen Menu (Top to Bottom)
    const burgerBtn = document.getElementById('burgerBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a, .mobile-nav-cta');

    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }

    const closeMenu = () => {
        if (mobileMenu) {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        }
    };

    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', closeMenu);
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // 2. Product Category Interactive Points
    const categoryPoints = document.querySelectorAll('.category-point');
    const categoryPreviewImg = document.getElementById('categoryPreviewImg');

    categoryPoints.forEach(point => {
        point.addEventListener('click', () => {
            categoryPoints.forEach(p => p.classList.remove('active'));
            point.classList.add('active');

            const newImg = point.getAttribute('data-image');
            if (categoryPreviewImg && newImg) {
                categoryPreviewImg.style.opacity = '0.4';
                setTimeout(() => {
                    categoryPreviewImg.src = newImg;
                    categoryPreviewImg.style.opacity = '1';
                }, 150);
            }
        });
    });

    // 3. Reusable Carousel Controller (Desktop transform + Mobile scroll)
    function initCarousel(trackId, prevBtnId, nextBtnId, mobilePrevId, mobileNextId) {
        const track = document.getElementById(trackId);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        const mobilePrev = document.getElementById(mobilePrevId);
        const mobileNext = document.getElementById(mobileNextId);

        if (!track) return;

        let currentIndex = 0;
        const totalCards = track.querySelectorAll('.product-card').length;

        const getVisibleCount = () => {
            if (window.innerWidth <= 576) return 1;
            if (window.innerWidth <= 991) return 2;
            return 4;
        };

        const updateDesktopSlide = () => {
            if (window.innerWidth <= 576) {
                track.style.transform = 'none';
                return;
            }
            const visibleCount = getVisibleCount();
            const maxIndex = Math.max(0, totalCards - visibleCount);
            currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));

            const card = track.querySelector('.product-card');
            if (!card) return;
            const gap = 20;
            const step = card.offsetWidth + gap;
            track.style.transform = `translateX(-${currentIndex * step}px)`;
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = Math.max(0, currentIndex - 1);
                updateDesktopSlide();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const maxIndex = Math.max(0, totalCards - getVisibleCount());
                currentIndex = Math.min(maxIndex, currentIndex + 1);
                updateDesktopSlide();
            });
        }

        const scrollMobile = (direction) => {
            const card = track.querySelector('.product-card');
            const scrollAmount = card ? card.offsetWidth + 14 : 260;
            track.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
        };

        if (mobilePrev) {
            mobilePrev.addEventListener('click', () => scrollMobile(-1));
        }

        if (mobileNext) {
            mobileNext.addEventListener('click', () => scrollMobile(1));
        }

        window.addEventListener('resize', updateDesktopSlide);
    }

    initCarousel('seriesTrack', 'seriesPrev', 'seriesNext', 'seriesMobilePrev', 'seriesMobileNext');
    initCarousel('trendingTrack', 'trendingPrev', 'trendingNext', 'trendingMobilePrev', 'trendingMobileNext');

    // 4. Our Process Accordions
    const accordionItems = document.querySelectorAll('.accordion-item');
    const processPreviewImg = document.getElementById('processPreviewImg');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (!header) return;

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            accordionItems.forEach(acc => {
                acc.classList.remove('active');
                const icon = acc.querySelector('.acc-icon');
                if (icon) {
                    icon.classList.remove('fa-minus');
                    icon.classList.add('fa-plus');
                }
            });

            if (!isActive) {
                item.classList.add('active');
                const icon = item.querySelector('.acc-icon');
                if (icon) {
                    icon.classList.remove('fa-plus');
                    icon.classList.add('fa-minus');
                }

                const newImg = item.getAttribute('data-image');
                if (processPreviewImg && newImg) {
                    processPreviewImg.style.opacity = '0.4';
                    setTimeout(() => {
                        processPreviewImg.src = newImg;
                        processPreviewImg.style.opacity = '1';
                    }, 150);
                }
            }
        });
    });

    // 5. Gallery Lightbox Popout (All Devices, Images + Videos)
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxVideo = document.getElementById('lightboxVideo');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    const galleryMedia = Array.from(galleryItems).map(item => {
        const videoSrc = item.getAttribute('data-video');
        if (videoSrc) return { type: 'video', src: videoSrc };
        const img = item.querySelector('img');
        return img ? { type: 'image', src: img.getAttribute('src') } : null;
    }).filter(Boolean);

    let currentLightboxIndex = 0;

    function updateLightbox() {
        const media = galleryMedia[currentLightboxIndex];
        if (!media) return;

        if (lightboxVideo) {
            lightboxVideo.pause();
            lightboxVideo.removeAttribute('src');
            lightboxVideo.style.display = 'none';
        }
        if (lightboxImg) {
            lightboxImg.style.display = 'none';
        }

        if (media.type === 'video' && lightboxVideo) {
            lightboxVideo.src = media.src;
            lightboxVideo.style.display = 'block';
            lightboxVideo.play().catch(() => {});
        } else if (lightboxImg) {
            lightboxImg.src = media.src;
            lightboxImg.style.display = 'block';
        }

        if (lightboxPrev) {
            lightboxPrev.classList.toggle('hidden', currentLightboxIndex <= 0);
        }
        if (lightboxNext) {
            lightboxNext.classList.toggle('hidden', currentLightboxIndex >= galleryMedia.length - 1);
        }
    }

    galleryItems.forEach((item, idx) => {
        item.addEventListener('click', () => {
            currentLightboxIndex = idx;
            updateLightbox();
            if (lightboxModal) {
                lightboxModal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    function closeLightbox() {
        if (lightboxVideo) {
            lightboxVideo.pause();
            lightboxVideo.removeAttribute('src');
        }
        if (lightboxModal) {
            lightboxModal.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeLightbox();
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentLightboxIndex > 0) {
                currentLightboxIndex--;
                updateLightbox();
            }
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentLightboxIndex < galleryMedia.length - 1) {
                currentLightboxIndex++;
                updateLightbox();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && currentLightboxIndex > 0) {
            currentLightboxIndex--;
            updateLightbox();
        }
        if (e.key === 'ArrowRight' && currentLightboxIndex < galleryMedia.length - 1) {
            currentLightboxIndex++;
            updateLightbox();
        }
    });

    // 6. Google Reviews Mobile Marquee + Touch Swipe
    const reviewWraps = document.querySelectorAll('.reviews-marquee-wrap');

    reviewWraps.forEach(wrap => {
        let isTouching = false;
        const dir = wrap.getAttribute('data-direction') === 'ltr' ? -1 : 1;

        wrap.addEventListener('touchstart', () => { isTouching = true; }, { passive: true });
        wrap.addEventListener('touchend', () => {
            setTimeout(() => { isTouching = false; }, 1200);
        }, { passive: true });

        if (dir === -1 && window.innerWidth <= 576) {
            wrap.scrollLeft = wrap.scrollWidth - wrap.clientWidth;
        }

        setInterval(() => {
            if (window.innerWidth > 576 || isTouching) return;

            const maxScroll = wrap.scrollWidth - wrap.clientWidth;
            if (maxScroll <= 0) return;

            if (dir === 1) {
                wrap.scrollLeft = wrap.scrollLeft >= maxScroll - 1 ? 0 : wrap.scrollLeft + 1;
            } else {
                wrap.scrollLeft = wrap.scrollLeft <= 1 ? maxScroll : wrap.scrollLeft - 1;
            }
        }, 25);
    });

    // 7. Scroll-triggered Animate.css fadeInUp on section items
    const animatedItems = document.querySelectorAll(
        'section .section-header-row, section .hero-text-box, section .subpage-hero-content, ' +
        'section .category-point, section .category-image-box, section .product-card, ' +
        'section .walk-card, section .plan-content, section .process-image-box, ' +
        'section .accordion-item, section .service-content, section .service-image-box, ' +
        'section .trust-image-wrap, section .trust-content, section .setup-card, ' +
        'section .gallery-item, section .review-card, section .package-card, ' +
        'section .about-page-text, section .about-page-image, section .contact-info-box, ' +
        'section .contact-form-box, section .legal-container > *'
    );

    if ('IntersectionObserver' in window && animatedItems.length > 0) {
        const animObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        animatedItems.forEach(el => animObserver.observe(el));
    }
});
