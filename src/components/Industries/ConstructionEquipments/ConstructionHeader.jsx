import React from 'react';
import { Link } from 'react-router-dom';

const ConstructionHeader = () => {
    return (
        <div className="portfolio-details__top">
            <div className="portfolio-details__title-and-social">
                <h3 className="portfolio-details__top-title">Future-Ready IT Solutions for<br /> Every Industry</h3>
                <div className="portfolio-details__social-box">
                    <p>Share now</p>
                    <div className="portfolio-details__social">
                        <a href="#"><span className="icon-facebook"></span></a>
                        <a href="#"><span className="icon-twitter"></span></a>
                        <a href="#"><span className="icon-linkedin"></span></a>
                    </div>
                </div>
            </div>
            <div className="portfolio-details__get-touch">
                <Link to="/contact">Get in touch<span className="icon-right-up"></span></Link>
                <div className="portfolio-details__get-touch-shape"></div>
            </div>
        </div>
    );
};

export default ConstructionHeader;
