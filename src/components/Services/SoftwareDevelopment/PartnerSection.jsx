import React from 'react';

const PartnerSection = () => {
    return (
        <>
            <h4 className="services-details__title-3">
                Your Partner in Digital Success
            </h4>
            <p className="services-details__text-4">
                Our services go beyond traditional marketing—offering innovative, data-driven, and tailored strategies to help your business thrive in the digital landscape. With a team of experts committed to creativity, precision, and measurable results, we deliver solutions that elevate your brand, engage your audience
            </p>
            <div className="services-details__points-box-2">
                <div className="row">
                    <div className="col-xl-6">
                        <ul className="services-details__points-two list-unstyled">
                            <li>
                                <div className="icon">
                                    <span className="icon-idea"></span>
                                </div>
                                <div className="content">
                                    <h5>Tailored Strategies</h5>
                                    <p>
                                        Customized marketing plans designed specifically for your business goals and target audience.
                                    </p>
                                </div>
                            </li>
                            <li>
                                <div className="icon">
                                    <span className="icon-strategy"></span>
                                </div>
                                <div className="content">
                                    <h5>End-to-End Solutions</h5>
                                    <p>
                                        From brand identity to advertising and content creation, we cover all aspects of digital marketing.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="col-xl-6">
                        <ul className="services-details__points-two services-details__points-two--two list-unstyled">
                            <li>
                                <div className="icon">
                                    <span className="icon-target"></span>
                                </div>
                                <div className="content">
                                    <h5>Data-Driven Decisions</h5>
                                    <p>
                                        Comprehensive analytics and insights to optimize campaigns and ensure measurable results.
                                    </p>
                                </div>
                            </li>
                            <li>
                                <div className="icon">
                                    <span className="icon-transparency"></span>
                                </div>
                                <div className="content">
                                    <h5>Transparent Reporting</h5>
                                    <p>
                                        Regular performance updates and easy-to-understand reports to keep you informed every step of the way.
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

export default PartnerSection;
