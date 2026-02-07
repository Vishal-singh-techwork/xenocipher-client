import React from 'react';
import { Link } from 'react-router-dom';

const ServicesSection = () => {
    return (
        <section className="services-two">
            <div className="services-two__shape-1"></div>
            <div className="container">
                <div className="services-two__top">
                    <div className="section-title text-left sec-title-animation animation-style2">
                        <div className="section-title__tagline-box">
                            <div className="section-title__tagline-shape-1"></div>
                            <span className="section-title__tagline">Our Services</span>
                            <div className="section-title__tagline-shape-2"></div>
                        </div>
                        <h2 className="section-title__title title-animation">
                            Your Business with Cutting-Edge IT<br />
                            Solutions
                            <img src="/assets/images/services/section-title-img.jpg" alt="" />
                            <span>Innovative IT Services</span><br /><span>Tailored for Your Success</span>
                        </h2>
                    </div>
                    <Link to="/services" className="services-two__round-text-box">
                        <div className="services-two__round-text-box-outer">
                            <div className="services-two__round-text-box-inner">
                                <div className="services-two__curved-circle">
                                    View All Project View All Services
                                </div>
                                <div className="services-two__round-icon">
                                    <img src="/assets/images/icon/services-two-round-icon.png" alt="" />
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="services-two__bottom">
                    <div className="services-two__services-list">
                        <div className="services-two__services-list-single services-two__services-list-single-1">
                            <div className="services-two__count-and-title">
                                <div className="services-two__count"></div>
                                <h3 className="services-two__title">
                                    <Link to="/software-development">Software Development <br />
                                        Solutions</Link>
                                </h3>
                            </div>
                            <div className="services-two__service-list-box">
                                <ul className="services-two__services-list-inner list-unstyled">
                                    <li>
                                        <p><span className="icon-plus"></span>UI/UX Design</p>
                                        <p><span className="icon-plus"></span>Mobile Application</p>
                                    </li>
                                    <li>
                                        <p><span className="icon-plus"></span>Mobile Application</p>
                                        <p><span className="icon-plus"></span>Research</p>
                                    </li>
                                    <li>
                                        <p><span className="icon-plus"></span>Research</p>
                                        <p><span className="icon-plus"></span>UI/UX Design</p>
                                    </li>
                                </ul>
                            </div>
                            <div className="services-two__hover-img">
                                <img src="/assets/images/services/services-2-1.jpg" alt="Image" />
                            </div>
                        </div>
                        <div className="services-two__services-list-single">
                            <div className="services-two__count-and-title">
                                <div className="services-two__count"></div>
                                <h3 className="services-two__title">
                                    <Link to="/security-and-surveillance">Cybersecurity Risk <br />
                                        Management</Link>
                                </h3>
                            </div>
                            <div className="services-two__service-list-box">
                                <ul className="services-two__services-list-inner list-unstyled">
                                    <li>
                                        <p><span className="icon-plus"></span>Security</p>
                                        <p><span className="icon-plus"></span>Performance</p>
                                    </li>
                                    <li>
                                        <p><span className="icon-plus"></span>Scalability</p>
                                        <p><span className="icon-plus"></span>Reliability</p>
                                    </li>
                                    <li>
                                        <p><span className="icon-plus"></span>Innovation</p>
                                        <p><span className="icon-plus"></span>Efficiency</p>
                                    </li>
                                </ul>
                            </div>
                            <div className="services-two__hover-img">
                                <img src="/assets/images/services/services-2-2.jpg" alt="Image" />
                            </div>
                        </div>
                        <div className="services-two__services-list-single">
                            <div className="services-two__count-and-title">
                                <div className="services-two__count"></div>
                                <h3 className="services-two__title">
                                    <Link to="/coming-soon">Cloud Solutions <br />
                                        Provider</Link>
                                </h3>
                            </div>
                            <div className="services-two__service-list-box">
                                <ul className="services-two__services-list-inner list-unstyled">
                                    <li>
                                        <p><span className="icon-plus"></span>Cloud Security</p>
                                        <p><span className="icon-plus"></span>Cloud Scalability</p>
                                    </li>
                                    <li>
                                        <p><span className="icon-plus"></span>Cloud Integration</p>
                                        <p><span className="icon-plus"></span>Cloud Performance</p>
                                    </li>
                                    <li>
                                        <p><span className="icon-plus"></span>Cloud Backup</p>
                                        <p><span className="icon-plus"></span>Cloud Optimization</p>
                                    </li>
                                </ul>
                            </div>
                            <div className="services-two__hover-img">
                                <img src="/assets/images/services/services-2-3.jpg" alt="Image" />
                            </div>
                        </div>
                        <div className="services-two__services-list-single">
                            <div className="services-two__count-and-title">
                                <div className="services-two__count"></div>
                                <h3 className="services-two__title">
                                    <Link to="/data-science-and-analytics">Data Analytics <br />
                                        Consulting</Link>
                                </h3>
                            </div>
                            <div className="services-two__service-list-box">
                                <ul className="services-two__services-list-inner list-unstyled">
                                    <li>
                                        <p><span className="icon-plus"></span>Data Insights</p>
                                        <p><span className="icon-plus"></span>Predictive Analytics</p>
                                    </li>
                                    <li>
                                        <p><span className="icon-plus"></span>Big Data</p>
                                        <p>
                                            <span className="icon-plus"></span>Business Intelligence
                                        </p>
                                    </li>
                                    <li>
                                        <p><span className="icon-plus"></span>Data Visualization</p>
                                        <p><span className="icon-plus"></span>Data Strategy</p>
                                    </li>
                                </ul>
                            </div>
                            <div className="services-two__hover-img">
                                <img src="/assets/images/services/services-2-4.jpg" alt="Image" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
