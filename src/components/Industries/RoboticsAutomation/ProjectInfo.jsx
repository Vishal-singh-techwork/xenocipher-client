import React from 'react';

const ProjectInfo = () => {
    return (
        <div className="portfolio-details__portfolio-list-inner">
            <ul className="portfolio-details__portfolio-list list-unstyled">
                <li>
                    <div className="icon">
                        <span className="icon-add-friend"></span>
                    </div>
                    <div className="content">
                        <span>Clients</span>
                        <p>Global Manufacturers &<br /> Logistics hubs</p>
                    </div>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-earning"></span>
                    </div>
                    <div className="content">
                        <span>Focus</span>
                        <p>Efficiency & Operational<br /> Robotic Safety</p>
                    </div>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-pin"></span>
                    </div>
                    <div className="content">
                        <span>Locations</span>
                        <p>Industrial Automation<br /> Zones</p>
                    </div>
                </li>
            </ul>
            <ul className="portfolio-details__portfolio-list portfolio-details__portfolio-list-2 list-unstyled">
                <li>
                    <div className="icon">
                        <span className="icon-real-estate-agency"></span>
                    </div>
                    <div className="content">
                        <span>Industry</span>
                        <p>Manufacturing & Industrial Robotics</p>
                    </div>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-calendar"></span>
                    </div>
                    <div className="content">
                        <span>Project End</span>
                        <p>November 12, 2025</p>
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default ProjectInfo;
