import React from 'react';

const GrowthSection = () => {
    return (
        <>
            <div className="services-details__points-box-2">
                <div className="row">
                    <div className="col-xl-6">
                        <div className="services-details__points-box-2-single">
                            <h4 className="services-details__points-box-2-title">Targeted PPC Campaigns</h4>
                            <p className="services-details__points-box-2-text">High-conversion ad spend optimization.</p>
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="services-details__points-box-2-single">
                            <h4 className="services-details__points-box-2-title">Organic Content Growth</h4>
                            <p className="services-details__points-box-2-text">Building authority through value-led content.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="services-details__bottom-img">
                <img src="/assets/images/services/services-details-bottom-img.jpg" alt="" />
            </div>
        </>
    );
};

export default GrowthSection;
