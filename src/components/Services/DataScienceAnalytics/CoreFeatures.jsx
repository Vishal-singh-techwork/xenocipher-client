import React from 'react';

const CoreFeatures = () => {
    return (
        <div className="services-details__points-box">
            <ul className="services-details__points list-unstyled">
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Identify Hidden Growth Opportunities</p>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Optimize Marketing & Customer Acquisition</p>
                </li>
            </ul>
            <ul className="services-details__points list-unstyled">
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Improve Operational Efficiency</p>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-tick-inside-circle"></span>
                    </div>
                    <p>Predict Future Market Trends</p>
                </li>
            </ul>
        </div>
    );
};

export default CoreFeatures;
