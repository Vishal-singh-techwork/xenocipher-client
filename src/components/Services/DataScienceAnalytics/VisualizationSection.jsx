import React from 'react';

const VisualizationSection = () => {
    return (
        <>
            <h3 className="services-details__title-2">Beyond Visualization: Strategic Intelligence</h3>
            <p className="services-details__text-2">
                We believe data should be accessible and understandable. Our custom dashboards and visualization tools bring your data to life, making it easy for stakeholders at all levels to grasp complex trends and make informed decisions quickly. Our team of data scientists combine statistical expertise with business acumen to build infrastructure that scales with your growth.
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
                        <div className="services-details__points-box-2-single">
                            <h4 className="services-details__points-box-2-title">Big Data Engineering</h4>
                            <p className="services-details__points-box-2-text">Processing massive datasets with Hadoop & Spark.</p>
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="services-details__points-box-2-single">
                            <h4 className="services-details__points-box-2-title">Predictive Modeling</h4>
                            <p className="services-details__points-box-2-text">AI algorithms to forecast customer behavior.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default VisualizationSection;
