import React from 'react';
import { Link } from 'react-router-dom';

const CTASection = () => {
    return (
        <>
            <div className="services-details__bottom-img">
                <img src="/assets/images/services/services-details-bottom-img.jpg" alt="" />
            </div>

            <h4 className="services-details__title-4">Turn Data into Your Superpower</h4>
            <p className="services-details__text-5">
                Our expertise spans the entire data lifecycle, from data engineering and warehousing to advanced statistical analysis and business intelligence. We help you build a robust data foundation that scales with your business needs and provides a clear ROI through optimized operations.
            </p>

            <div className="services-details__cta">
                <div className="services-details__cta-content">
                    <h3 className="services-details__cta-title">Start Your Data Journey</h3>
                    <p className="services-details__cta-text">
                        Let's discuss how our data science expertise can help you make smarter business decisions.
                    </p>
                    <Link to="/contact" className="thm-btn services-details__cta-btn">Consult Our Experts</Link>
                </div>
            </div>
        </>
    );
};

export default CTASection;
