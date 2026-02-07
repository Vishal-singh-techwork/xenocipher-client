import React, { useState, useRef, useEffect } from 'react';

/**
 * ProductGallery - Image carousel with responsive zoom (Desktop Hover, Mobile Lightbox)
 */
const ProductGallery = ({ product }) => {
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
    const imageRefs = useRef([]);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    if (!product) return null;

    const handleImageClick = (image) => {
        if (isMobile) {
            setSelectedImage(image);
            setIsLightboxOpen(true);
        }
    };

    const handleMouseMove = (e, index) => {
        if (isMobile) return;
        const img = imageRefs.current[index];
        const rect = img.parentElement.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        img.style.transformOrigin = `${x}% ${y}%`;
    };

    return (
        <div className="product-details__left">
            <div className="product-details__left-inner">
                <div className="product-details__content-box">
                    <div className="swiper-container" id="shop-details-one__carousel">
                        <div className="swiper-wrapper">
                            {product.images.gallery.map((image, index) => (
                                <div key={index} className="swiper-slide">
                                    <div
                                        className={`product-details__img ${!isMobile ? 'zoom-on-hover' : 'tap-to-zoom'}`}
                                        onMouseMove={(e) => handleMouseMove(e, index)}
                                        onClick={() => handleImageClick(image)}
                                    >
                                        <img
                                            src={image}
                                            alt={product.name}
                                            ref={el => imageRefs.current[index] = el}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="product-details__nav">
                        <div className="swiper-button-prev" id="product-details__swiper-button-prev">
                            <i className="icon-left-arrow"></i>
                        </div>
                        <div className="swiper-button-next" id="product-details__swiper-button-next">
                            <i className="icon-right-arrow"></i>
                        </div>
                    </div>
                </div>
                <div className="product-details__thumb-box">
                    <div className="swiper-container" id="shop-details-one__thumb">
                        <div className="swiper-wrapper">
                            {product.images.thumbnails.map((thumb, index) => (
                                <div key={index} className="swiper-slide">
                                    <div className="product-details__thumb-img">
                                        <img src={thumb} alt={`${product.name} thumbnail ${index + 1}`} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Lightbox */}
            {isLightboxOpen && (
                <div className="lightbox-overlay" onClick={() => setIsLightboxOpen(false)}>
                    <div className="lightbox-content" onClick={e => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={() => setIsLightboxOpen(false)}>&times;</button>
                        <img src={selectedImage} alt="Full size" className="lightbox-img" />
                        <p className="lightbox-hint">Pinch to zoom available on mobile devices</p>
                    </div>
                </div>
            )}

            <style jsx>{`
                .zoom-on-hover {
                    position: relative;
                    overflow: hidden;
                    cursor: zoom-in;
                }
                .zoom-on-hover img {
                    transition: transform 0.3s ease-out;
                }
                .zoom-on-hover:hover img {
                    transform: scale(2);
                }
                .tap-to-zoom {
                    cursor: pointer;
                }
                .lightbox-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.95);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 10000;
                }
                .lightbox-content {
                    position: relative;
                    max-width: 95%;
                    max-height: 95%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
                .lightbox-img {
                    max-width: 100%;
                    max-height: 85vh;
                    object-fit: contain;
                }
                .lightbox-close {
                    position: absolute;
                    top: -40px;
                    right: 0;
                    background: none;
                    border: none;
                    color: white;
                    font-size: 40px;
                    cursor: pointer;
                }
                .lightbox-hint {
                    color: #ccc;
                    margin-top: 15px;
                    font-style: italic;
                    font-size: 14px;
                }
            `}</style>
        </div>
    );
};

export default ProductGallery;
