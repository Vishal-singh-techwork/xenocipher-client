import React from 'react';
import { Link } from 'react-router-dom';

const ManufacturingHeader = () => {
    return (
        <div className="portfolio-details__top">
            <div className="portfolio-details__title-and-social">
                <h3 className="portfolio-details__top-title">
                    Future-Ready IT Solutions for<br /> the Manufacturing Industry
                </h3>
                <div className="portfolio-details__social-box">
                    <p>Share now</p>
                    <div className="portfolio-details__social">
                        <a href="#"><span className="icon-facebook"></span></a>
                        <a href="#"><span className="icon-dribble"></span></a>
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

export default ManufacturingHeader;
