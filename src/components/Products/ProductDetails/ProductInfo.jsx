import React, { useState } from 'react';
import InquiryModal from './InquiryModal';

/**
 * ProductInfo - B2B Product details, pricing, sales inquiry, spec sheet download
 */
const ProductInfo = ({ product }) => {
    const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

    if (!product) return null;

    const handleDownload = (e) => {
        e.preventDefault();
        if (product.specSheetUrl) {
            // Trigger download
            const link = document.createElement('a');
            link.href = product.specSheetUrl;
            link.download = `${product.name.replace(/\s+/g, '_')}_Spec_Sheet.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            alert('Spec sheet not available for this product.');
        }
    };

    return (
        <div className="product-details__right">
            <div className="product-details__top">
                <h3 className="product-details__title">
                    {product.name} <span>${product.price.toFixed(2)}</span>
                </h3>
            </div>
            <div className="product-details__reveiw">
                {[...Array(5)].map((_, i) => (
                    <i key={i} className="icon-pointed-star"></i>
                ))}
                <span>{product.reviewsCount} customer reviews</span>
            </div>
            <div className="product-details__content">
                <p className="product-details__content-text1">{product.fullDescription}</p>
                <p className="product-details__content-text2">
                    REF. {product.refCode} <br /> {product.availableInStore ? 'Available in store' : 'Online only'}
                </p>
            </div>
            <div className="product-details__select">
                <div className="product-details__select-size">
                    <h3>Technical Configuration:</h3>
                    <ul className="list-unstyled">
                        {product.sizes.map((size, index) => (
                            <li key={size}>
                                <input type="radio" id={`size${index + 1}`} name="rating" defaultChecked={index === 0} />
                                <label htmlFor={`size${index + 1}`}><i></i><span>{size}</span></label>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="product-details__inner">
                {/* Quantity removed for B2B Model */}
                <div className="product-details__buttons-boxes b2b-model">
                    <div className="product-details__buttons-1">
                        <button
                            type="button"
                            className="thm-btn inquiry-btn"
                            onClick={() => setIsInquiryModalOpen(true)}
                        >
                            Sales Inquiry
                            <span className="far fa-envelope"></span>
                        </button>
                    </div>
                    <div className="product-details__buttons-2">
                        <button
                            type="button"
                            className="thm-btn download-btn"
                            onClick={handleDownload}
                        >
                            Download Product Detail Sheet
                            <span className="fas fa-download"></span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="product-details__social">
                <div className="title"><h3>Share with friends:</h3></div>
                <div className="product-details__social-link">
                    <a href="#"><span className="fab fa-twitter"></span></a>
                    <a href="#"><span className="fab fa-facebook"></span></a>
                    <a href="#"><span className="fab fa-pinterest-p"></span></a>
                    <a href="#"><span className="fab fa-instagram"></span></a>
                </div>
            </div>

            <InquiryModal
                isOpen={isInquiryModalOpen}
                onClose={() => setIsInquiryModalOpen(false)}
                productName={product.name}
            />

            <style jsx>{`
                .b2b-model {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    width: 100%;
                }
                .b2b-model div {
                    width: 100%;
                }
                .thm-btn {
                    width: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 10px;
                    padding: 15px 30px;
                }
                .inquiry-btn {
                    background-color: #222;
                }
                .inquiry-btn:hover {
                    background-color: var(--thm-primary);
                }
                .download-btn {
                    background-color: var(--thm-primary);
                }
                .download-btn:hover {
                    background-color: #222;
                }
            `}</style>
        </div>
    );
};

export default ProductInfo;
