import React from 'react';

const PhilosophySection = () => {
    return (
        <>
            <h3 className="services-details__title-2">Our Automation Philosophy</h3>
            <p className="services-details__text-2">
                We believe that automation should be intuitive and practically invisible. By focusing on user experience and robust backend engineering, we ensure that your smart systems respond predictably and reliably, enhancing your lifestyle without adding complexity.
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

export default PhilosophySection;
