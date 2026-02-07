import React from 'react';

const StrategySection = () => {
    return (
        <>
            <h3 className="services-details__title-2">Engage, Convert, and Retain</h3>
            <p className="services-details__text-2">
                We believe that effective marketing goes beyond raw traffic. Our approach focuses on the entire customer journey, optimizing every touchpoint from initial discovery to final purchase and beyond. By combining data-driven insights with compelling storytelling, we build a strong community around your brand and ensure long-term sustainability.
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
        </>
    );
};

export default StrategySection;
