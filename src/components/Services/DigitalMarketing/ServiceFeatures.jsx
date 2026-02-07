import React from 'react';

const ServiceFeatures = () => {
    return (
        <div className="services-details__points-box">
            <ul className="services-details__points list-unstyled">
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Search Engine Optimization (SEO)</p>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Pay-Per-Click (PPC) Advertising</p>
                </li>
            </ul>
            <ul className="services-details__points list-unstyled">
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Social Media Strategy</p>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Content Marketing & Email</p>
                </li>
            </ul>
        </div>
    );
};

export default ServiceFeatures;
