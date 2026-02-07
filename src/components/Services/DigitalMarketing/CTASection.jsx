import React from 'react';
import { Link } from 'react-router-dom';

const CTASection = () => {
    return (
        <>
            <h4 className="services-details__title-4">Grow Your Brand Faster</h4>
            <p className="services-details__text-5">
                Whether you are a startup looking for your first customers or an established enterprise seeking to dominate your niche, Xenocipher provides the technical depth and creative flair needed to succeed in today's crowded digital marketplace. Let's discuss how we can help you achieve your goals.
            </p>

            <div className="services-details__cta">
                <div className="services-details__cta-content">
                    <h3 className="services-details__cta-title">Start Your Marketing Audit</h3>
                    <p className="services-details__cta-text">
                        Let's analyze your current presence and identify hidden growth opportunities.
                    </p>
                    <Link to="/contact" className="thm-btn services-details__cta-btn">Get a Free Audit</Link>
                </div>
            </div>
        </>
    );
};

export default CTASection;
