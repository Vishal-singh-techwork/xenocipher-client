import React from 'react';
import { Link } from 'react-router-dom';

const CTASection = () => {
    return (
        <>
            <div className="services-details__bottom-img">
                <img src="/assets/images/services/services-details-bottom-img.jpg" alt="" />
            </div>

            <h4 className="services-details__title-4">Bring Your Products to Life</h4>
            <p className="services-details__text-5">
                Our expertise spans the entire development lifecycle, from initial hardware concept to volume production. We help you navigate the complexities of component selection, design for manufacturing (DFM), and rigorous testing protocols to ensure your product is ready for the real world.
            </p>

            <div className="services-details__cta">
                <div className="services-details__cta-content">
                    <h3 className="services-details__cta-title">Ready to Prototoype?</h3>
                    <p className="services-details__cta-text">
                        Let's discuss your embedded project requirements and build the next big thing together.
                    </p>
                    <Link to="/contact" className="thm-btn services-details__cta-btn">Start Your Project</Link>
                </div>
            </div>
        </>
    );
};

export default CTASection;
