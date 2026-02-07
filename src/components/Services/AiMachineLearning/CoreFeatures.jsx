import React from 'react';

const CoreFeatures = () => {
    return (
        <div className="services-details__points-box">
            <div className="row">
                <div className="col-xl-6">
                    <ul className="services-details__points list-unstyled">
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Automate Complex & Repetitive Tasks</p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Personalize Customer Experiences at Scale</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="col-xl-6">
                    <ul className="services-details__points list-unstyled">
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Predictive Insights for Strategic Planning</p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Enhanced Decision-Making with Big Data</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CoreFeatures;
