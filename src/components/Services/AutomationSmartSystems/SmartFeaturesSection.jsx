import React from 'react';

const SmartFeaturesSection = () => {
    return (
        <>
            <div className="services-details__points-box-2">
                <div className="row">
                    <div className="col-xl-6">
                        <ul className="services-details__points-two list-unstyled">
                            <li>
                                <div className="icon">
                                    <span className="icon-idea"></span>
                                </div>
                                <div className="content">
                                    <h5>Voice & Gesture Control</h5>
                                    <p>
                                        Advanced interaction models for a truly hands-free experience.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="col-xl-6">
                        <ul className="services-details__points-two list-unstyled">
                            <li>
                                <div className="icon">
                                    <span className="icon-checking"></span>
                                </div>
                                <div className="content">
                                    <h5>Real-time Energy Analytics</h5>
                                    <p>
                                        Granular insights into your consumption patterns to drive sustainability.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="services-details__bottom-img">
                <img src="/assets/images/services/services-details-bottom-img.jpg" alt="" />
            </div>
        </>
    );
};

export default SmartFeaturesSection;
