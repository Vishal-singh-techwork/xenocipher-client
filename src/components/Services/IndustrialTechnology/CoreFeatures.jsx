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
                                <p>Predictive Maintenance & Monitoring</p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Real-time Asset Health Tracking</p>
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
                                <p>Energy & Resource Optimization</p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Data-Driven Process Insights</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CoreFeatures;
