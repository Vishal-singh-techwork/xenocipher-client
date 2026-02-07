import React from 'react';

const HardwareSection = () => {
    return (
        <>
            <h3 className="services-details__title-2">Hardware-Driven Software Excellence</h3>
            <p className="services-details__text-2">
                We specialize in low-level firmware and hardware design constraints. Our team ensures that your embedded systems are optimized for performance, power consumption, and cost, giving you a competitive edge in the market. We combine deep hardware knowledge with advanced software engineering to deliver systems that are both robust and scalable.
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
                            <h4 className="services-details__points-box-2-title">Microcontroller Experts</h4>
                            <p className="services-details__points-box-2-text">STM32, ESP32, and ARM Cortex mastery.</p>
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="services-details__points-box-2-single">
                            <h4 className="services-details__points-box-2-title">Robust Drivers</h4>
                            <p className="services-details__points-box-2-text">High-performance HAL and middleware.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HardwareSection;
