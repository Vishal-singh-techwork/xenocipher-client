import React from 'react';

const EthicsSection = () => {
    return (
        <>
            <h3 className="services-details__title-2">Ethics and Transparency in AI</h3>
            <p className="services-details__text-2">
                We don't just build models; we integrate them into your workflows to deliver real-world impact. Whether you're looking to automate customer support or optimize complex industrial processes, we have the expertise to guide you.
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
                                    <h5>Generative AI Integration</h5>
                                    <p>
                                        Leveraging LLMs and generative models for creative and functional automation.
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
                                    <h5>Custom Neural Architectures</h5>
                                    <p>
                                        Designing specific deep learning models for niche industry requirements.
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

export default EthicsSection;
