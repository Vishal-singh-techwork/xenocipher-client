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
                        <p>Global Retail<br /> Giants</p>
                    </div>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-earning"></span>
                    </div>
                    <div className="content">
                        <span>Focus</span>
                        <p>Conversion & UX<br /> Optimization</p>
                    </div>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-pin"></span>
                    </div>
                    <div className="content">
                        <span>Locations</span>
                        <p>Digital Market<br /> Expansions</p>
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
                        <p>E-Commerce & Digital Trade</p>
                    </div>
                </li>
                <li>
                    <div className="icon">
                        <span className="icon-calendar"></span>
                    </div>
                    <div className="content">
                        <span>Target Launch</span>
                        <p>September 21, 2025</p>
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default ProjectInfo;
