import React from 'react';
import { Link } from 'react-router-dom';

const PortfolioSection = () => {
    return (
        <section className="portfolio-one pb-0">
            <h2 className="portfolio-one__big-text">portfolio</h2>

            <div className="container">
                <div className="portfolio-one__top">
                    <div className="section-title text-left sec-title-animation animation-style2">
                        <div className="section-title__tagline-box">
                            <div className="section-title__tagline-shape-1"></div>
                            <span className="section-title__tagline">See Our Works</span>
                            <div className="section-title__tagline-shape-2"></div>
                        </div>
                        <h2 className="section-title__title title-animation">
                            How We've <span>Empowered</span><br /><span>Businesses with Innovative</span><br />Tech Solutions
                        </h2>
                    </div>
                    <Link to="/portfolio" className="portfolio-one__round-text-box">
                        <div className="portfolio-one__round-text-box-outer">
                            <div className="portfolio-one__round-text-box-inner">
                                <div className="portfolio-one__curved-circle">
                                    View All Project View All Project
                                </div>
                                <div className="portfolio-one__round-icon">
                                    <img src="/assets/images/icon/portfolio-one-round-icon.png" alt="" />
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
            <div className="portfolio-one__bottom">
                <div className="portfolio-one__carousel owl-carousel owl-theme">
                    <div className="item">
                        <div className="portfolio-one__single">
                            <div className="portfolio-one__img-box">
                                <div className="portfolio-one__img">
                                    <img src="/assets/images/project/portfolio-1-1.jpg" alt="" />
                                    <div className="portfolio-one__tag">
                                        <span>Web Development</span>
                                        <span>Branding</span>
                                    </div>
                                </div>
                            </div>
                            <div className="portfolio-one__content">
                                <div className="portfolio-one__title-box">
                                    <h3 className="portfolio-one__title">
                                        <Link to="/portfolio-details">Innovative Digital Solutions</Link>
                                    </h3>
                                    <p className="portfolio-one__text">Pioneering next-gen IT solutions.</p>
                                </div>
                                <div className="portfolio-one__arrow">
                                    <a href="/assets/images/project/portfolio-1-1.jpg" className="img-popup"><span className="icon-right-arrow"></span></a>
                                </div>
                                <div className="portfolio-one__year"><span>2025</span></div>
                            </div>
                        </div>
                    </div>
                    <div className="item">
                        <div className="portfolio-one__single">
                            <div className="portfolio-one__img-box">
                                <div className="portfolio-one__img">
                                    <img src="/assets/images/project/portfolio-1-2.jpg" alt="" />
                                    <div className="portfolio-one__tag">
                                        <span>UI/UX Design</span>
                                        <span>Product Design</span>
                                    </div>
                                </div>
                            </div>
                            <div className="portfolio-one__content">
                                <div className="portfolio-one__title-box">
                                    <h3 className="portfolio-one__title">
                                        <Link to="/portfolio-details">Empowering Businesses</Link>
                                    </h3>
                                    <p className="portfolio-one__text">Delivering smart, scalable tech.</p>
                                </div>
                                <div className="portfolio-one__arrow">
                                    <a href="/assets/images/project/portfolio-1-2.jpg" className="img-popup"><span className="icon-right-arrow"></span></a>
                                </div>
                                <div className="portfolio-one__year"><span>2025</span></div>
                            </div>
                        </div>
                    </div>
                    <div className="item">
                        <div className="portfolio-one__single">
                            <div className="portfolio-one__img-box">
                                <div className="portfolio-one__img">
                                    <img src="/assets/images/project/portfolio-1-3.jpg" alt="" />
                                    <div className="portfolio-one__tag">
                                        <span>Cyber Security</span>
                                        <span>Cloud</span>
                                    </div>
                                </div>
                            </div>
                            <div className="portfolio-one__content">
                                <div className="portfolio-one__title-box">
                                    <h3 className="portfolio-one__title">
                                        <Link to="/portfolio-details">Secure Cloud Systems</Link>
                                    </h3>
                                    <p className="portfolio-one__text">Protecting your digital assets.</p>
                                </div>
                                <div className="portfolio-one__arrow">
                                    <a href="/assets/images/project/portfolio-1-3.jpg" className="img-popup"><span className="icon-right-arrow"></span></a>
                                </div>
                                <div className="portfolio-one__year"><span>2025</span></div>
                            </div>
                        </div>
                    </div>
                    <div className="item">
                        <div className="portfolio-one__single">
                            <div className="portfolio-one__img-box">
                                <div className="portfolio-one__img">
                                    <img src="/assets/images/project/portfolio-1-4.jpg" alt="" />
                                    <div className="portfolio-one__tag">
                                        <span>Branding</span>
                                        <span>Marketing</span>
                                    </div>
                                </div>
                            </div>
                            <div className="portfolio-one__content">
                                <div className="portfolio-one__title-box">
                                    <h3 className="portfolio-one__title">
                                        <Link to="/portfolio-details">Brand Identity & Strategy</Link>
                                    </h3>
                                    <p className="portfolio-one__text">Building strong, memorable brands.</p>
                                </div>
                                <div className="portfolio-one__arrow">
                                    <a href="/assets/images/project/portfolio-1-4.jpg" className="img-popup"><span className="icon-right-arrow"></span></a>
                                </div>
                                <div className="portfolio-one__year"><span>2025</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PortfolioSection;
