import React from 'react';

const CoreFeatures = () => {
    return (
        <>
            <h4 className="services-details__title-2">
                Services Core Features
            </h4>
            <p className="services-details__text-3">
                Tailored marketing strategies aligned with your business goals. Competitor analysis and market research for actionable insights. Roadmaps for short-term campaigns and long-term growth. content creation and scheduling for maximum engagement. Community management to interact with your audience.
            </p>
            <div className="services-details__points-box">
                <div className="row">
                    <div className="col-xl-6">
                        <ul className="services-details__points-list list-unstyled">
                            <li>
                                <div className="icon">
                                    <span className="icon-tick-inside-circle"></span>
                                </div>
                                <p>
                                    On-page and off-page optimization for better search rankings.
                                </p>
                            </li>
                            <li>
                                <div className="icon">
                                    <span className="icon-tick-inside-circle"></span>
                                </div>
                                <p>
                                    Targeted ad campaigns on platforms like Google Ads, Facebook, and Instagram
                                </p>
                            </li>
                            <li>
                                <div className="icon">
                                    <span className="icon-tick-inside-circle"></span>
                                </div>
                                <p>
                                    Development of a unique tone of voice for your brand. Brand Identity Creation
                                </p>
                            </li>
                        </ul>
                    </div>
                    <div className="col-xl-6">
                        <ul className="services-details__points-list services-details__points-list--two list-unstyled">
                            <li>
                                <div className="icon">
                                    <span className="icon-tick-inside-circle"></span>
                                </div>
                                <p>
                                    Regular performance audits to stay ahead of competitors.
                                </p>
                            </li>
                            <li>
                                <div className="icon">
                                    <span className="icon-tick-inside-circle"></span>
                                </div>
                                <p>
                                    Detailed reports on campaign performance and user engagement.
                                </p>
                            </li>
                            <li>
                                <div className="icon">
                                    <span className="icon-tick-inside-circle"></span>
                                </div>
                                <p>
                                    Insights-driven recommendations for continuous improvement.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CoreFeatures;
