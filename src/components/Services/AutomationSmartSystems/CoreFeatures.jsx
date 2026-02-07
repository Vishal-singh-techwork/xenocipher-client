import React from 'react';

const CoreFeatures = () => {
    return (
        <div className="services-details__points-box">
            <div className="row">
                <div className="col-xl-6">
                    <ul className="services-details__points list-unstyled">
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Integrated Smart Home Control</p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Building Management Systems (BMS)</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="col-xl-6">
                    <ul className="services-details__points list-unstyled">
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Automated Energy Optimization</p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <span className="icon-check"></span>
                            </div>
                            <div className="text">
                                <p>Unified Enterprise Monitoring</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CoreFeatures;
