import React from 'react';

const CoreFeatures = () => {
    return (
        <div className="services-details__points-box">
            <ul className="services-details__points list-unstyled">
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Real-Time Performance (RTOS)</p>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Low-Power Optimization</p>
                </li>
            </ul>
            <ul className="services-details__points list-unstyled">
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Custom PCB Design & Prototyping</p>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>IoT Connectivity & Security</p>
                </li>
            </ul>
        </div>
    );
};

export default CoreFeatures;
