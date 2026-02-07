import React from 'react';

const AIInsightsSection = () => {
    return (
        <>
            <h3 className="services-details__title-2">Beyond Connectivity: AI-Powered Insights</h3>
            <p className="services-details__text-2">
                We don't just connect your machines; we make them think. By applying machine learning models to your industrial data, we can predict failures before they happen, identify hidden bottlenecks, and prescribe the best actions for your operators in real-time.
            </p>
            <div className="services-details__img-box">
                <div className="row">
                    <div className="col-xl-6">
                        <div className="services-details__img-box-img">
                            <img src="/assets/images/services/services-details-img-box-img-1.jpg" alt="" />
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="services-details__img-box-img">
                            <img src="/assets/images/services/services-details-img-box-img-2.jpg" alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="services-details__points-box-2">
                <div className="row">
                    <div className="col-xl-6">
                        <ul className="services-details__points-two list-unstyled">
                            <li>
                                <div className="icon">
                                    <span className="icon-idea"></span>
                                </div>
                                <div className="content">
                                    <h5>Secure Industrial Edge</h5>
                                    <p>
                                        Robust security frameworks designed for critical infrastructure.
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
                                    <h5>Scalable IIoT Architectures</h5>
                                    <p>
                                        Solutions that grow from single-pilot projects to global deployments.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AIInsightsSection;
