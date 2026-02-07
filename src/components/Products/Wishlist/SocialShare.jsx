import React from 'react';

/**
 * SocialShare - Social media sharing links
 */
const SocialShare = () => {
    return (
        <div className="product-details__social two">
            <div className="title">
                <h3>Share with friends:</h3>
            </div>
            <div className="product-details__social-link">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <span className="fab fa-twitter"></span>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <span className="fab fa-facebook"></span>
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
                    <span className="fab fa-pinterest-p"></span>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <span className="fab fa-instagram"></span>
                </a>
            </div>
        </div>
    );
};

export default SocialShare;
