import React from 'react';
import { Link } from 'react-router-dom';

const PortfolioSection = () => {
    return (
        <section className="portfolio-two">
            <div className="portfolio-two__shape-1 float-bob-y">
                <img src="/assets/images/shapes/portfolio-two-shape-1.png" alt="" />
            </div>
            <div className="portfolio-two__shape-2"></div>
            <div className="portfolio-two__shape-3"></div>
            <div className="portfolio-two__shape-4"></div>
            <div className="container">
                <div className="section-title text-center sec-title-animation animation-style1">
                    <div className="section-title__tagline-box">
                        <div className="section-title__tagline-shape-1"></div>
                        <span className="section-title__tagline">Portfolio</span>
                        <div className="section-title__tagline-shape-2"></div>
                    </div>
                    <h2 className="section-title__title title-animation">
                        Explore Our Creative <span>Journey</span><br />
                        <span> Crafting Success Through</span>
                    </h2>
                </div>
                <div className="portfolio-two__carousel-container">
                    <div className="portfolio-two__carousel owl-carousel owl-theme">
                        {/* Portfolio Two Single Start */}
                        <div className="item">
                            <div className="portfolio-two__single-box">
                                <ul className="portfolio-two__box list-unstyled">
                                    <li>
                                        <div className="portfolio-two__box-content">
                                            <div className="single-portfolio-two__bg" style={{ backgroundImage: 'url(/assets/images/project/portfolio-2-1.jpg)' }}></div>
                                            <div className="portfolio-two__title">
                                                <h3>
                                                    <Link to="/portfolio-details">Innovative Solutions,<br />
                                                        Powerful Results</Link>
                                                </h3>
                                            </div>
                                            <div className="portfolio-two__content-box">
                                                <div className="portfolio-two__icon">
                                                    <Link to="/portfolio-details" className="img-popup"><span className="icon-right-arrow-1"></span></Link>
                                                </div>
                                                <div className="portfolio-two__title-box">
                                                    <h3 className="portfolio-two__title-2">
                                                        <Link to="/portfolio-details">Innovative Solutions,<br />
                                                            Powerful Results</Link>
                                                    </h3>
                                                    <p className="portfolio-two__text">
                                                        Explore How We've Empowered Businesses with
                                                        Innovative Tech Solutions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="active">
                                        <div className="portfolio-two__box-content">
                                            <div className="single-portfolio-two__bg" style={{ backgroundImage: 'url(/assets/images/project/portfolio-2-2.jpg)' }}></div>
                                            <div className="portfolio-two__title">
                                                <h3>
                                                    <Link to="/portfolio-details">Transforming Ideas Into<br />
                                                        Digital Excellence</Link>
                                                </h3>
                                            </div>
                                            <div className="portfolio-two__content-box">
                                                <div className="portfolio-two__icon">
                                                    <Link to="/portfolio-details" className="img-popup"><span className="icon-right-arrow-1"></span></Link>
                                                </div>
                                                <div className="portfolio-two__title-box">
                                                    <h3 className="portfolio-two__title-2">
                                                        <Link to="/portfolio-details">Transforming Ideas Into Digital
                                                            Excellence</Link>
                                                    </h3>
                                                    <p className="portfolio-two__text">
                                                        Explore How We've Empowered Businesses with
                                                        Innovative Tech Solutions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="portfolio-two__box-content">
                                            <div className="single-portfolio-two__bg" style={{ backgroundImage: 'url(/assets/images/project/portfolio-2-3.jpg)' }}></div>
                                            <div className="portfolio-two__title">
                                                <h3>
                                                    <Link to="/portfolio-details">Driving Success Through<br />
                                                        Technology</Link>
                                                </h3>
                                            </div>
                                            <div className="portfolio-two__content-box">
                                                <div className="portfolio-two__icon">
                                                    <Link to="/portfolio-details" className="img-popup"><span className="icon-right-arrow-1"></span></Link>
                                                </div>
                                                <div className="portfolio-two__title-box">
                                                    <h3 className="portfolio-two__title-2">
                                                        <Link to="/portfolio-details">Driving Success Through
                                                            Technology</Link>
                                                    </h3>
                                                    <p className="portfolio-two__text">
                                                        Explore How We've Empowered Businesses with
                                                        Innovative Tech Solutions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="portfolio-two__box-content">
                                            <div className="single-portfolio-two__bg" style={{ backgroundImage: 'url(/assets/images/project/portfolio-2-4.jpg)' }}></div>
                                            <div className="portfolio-two__title">
                                                <h3>
                                                    <Link to="/portfolio-details">Empowering Businesses<br />
                                                        with Cutting-Edge IT</Link>
                                                </h3>
                                            </div>
                                            <div className="portfolio-two__content-box">
                                                <div className="portfolio-two__icon">
                                                    <Link to="/portfolio-details" className="img-popup"><span className="icon-right-arrow-1"></span></Link>
                                                </div>
                                                <div className="portfolio-two__title-box">
                                                    <h3 className="portfolio-two__title-2">
                                                        <Link to="/portfolio-details">Empowering Businesses with
                                                            Cutting-Edge IT</Link>
                                                    </h3>
                                                    <p className="portfolio-two__text">
                                                        Explore How We've Empowered Businesses with
                                                        Innovative Tech Solutions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        {/* Portfolio Two Single End */}
                        {/* Portfolio Two Single Start */}
                        <div className="item">
                            <div className="portfolio-two__single-box">
                                <ul className="portfolio-two__box list-unstyled">
                                    <li>
                                        <div className="portfolio-two__box-content">
                                            <div className="single-portfolio-two__bg" style={{ backgroundImage: 'url(/assets/images/project/portfolio-2-1.jpg)' }}></div>
                                            <div className="portfolio-two__title">
                                                <h3>
                                                    <Link to="/portfolio-details">Innovative Solutions,<br />
                                                        Powerful Results</Link>
                                                </h3>
                                            </div>
                                            <div className="portfolio-two__content-box">
                                                <div className="portfolio-two__icon">
                                                    <Link to="/portfolio-details" className="img-popup"><span className="icon-right-arrow-1"></span></Link>
                                                </div>
                                                <div className="portfolio-two__title-box">
                                                    <h3 className="portfolio-two__title-2">
                                                        <Link to="/portfolio-details">Innovative Solutions,<br />
                                                            Powerful Results</Link>
                                                    </h3>
                                                    <p className="portfolio-two__text">
                                                        Explore How We've Empowered Businesses with
                                                        Innovative Tech Solutions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="active">
                                        <div className="portfolio-two__box-content">
                                            <div className="single-portfolio-two__bg" style={{ backgroundImage: 'url(/assets/images/project/portfolio-2-2.jpg)' }}></div>
                                            <div className="portfolio-two__title">
                                                <h3>
                                                    <Link to="/portfolio-details">Transforming Ideas Into<br />
                                                        Digital Excellence</Link>
                                                </h3>
                                            </div>
                                            <div className="portfolio-two__content-box">
                                                <div className="portfolio-two__icon">
                                                    <Link to="/portfolio-details" className="img-popup"><span className="icon-right-arrow-1"></span></Link>
                                                </div>
                                                <div className="portfolio-two__title-box">
                                                    <h3 className="portfolio-two__title-2">
                                                        <Link to="/portfolio-details">Transforming Ideas Into Digital
                                                            Excellence</Link>
                                                    </h3>
                                                    <p className="portfolio-two__text">
                                                        Explore How We've Empowered Businesses with
                                                        Innovative Tech Solutions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="portfolio-two__box-content">
                                            <div className="single-portfolio-two__bg" style={{ backgroundImage: 'url(/assets/images/project/portfolio-2-3.jpg)' }}></div>
                                            <div className="portfolio-two__title">
                                                <h3>
                                                    <Link to="/portfolio-details">Driving Success Through<br />
                                                        Technology</Link>
                                                </h3>
                                            </div>
                                            <div className="portfolio-two__content-box">
                                                <div className="portfolio-two__icon">
                                                    <Link to="/portfolio-details" className="img-popup"><span className="icon-right-arrow-1"></span></Link>
                                                </div>
                                                <div className="portfolio-two__title-box">
                                                    <h3 className="portfolio-two__title-2">
                                                        <Link to="/portfolio-details">Driving Success Through
                                                            Technology</Link>
                                                    </h3>
                                                    <p className="portfolio-two__text">
                                                        Explore How We've Empowered Businesses with
                                                        Innovative Tech Solutions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="portfolio-two__box-content">
                                            <div className="single-portfolio-two__bg" style={{ backgroundImage: 'url(/assets/images/project/portfolio-2-4.jpg)' }}></div>
                                            <div className="portfolio-two__title">
                                                <h3>
                                                    <Link to="/portfolio-details">Empowering Businesses<br />
                                                        with Cutting-Edge IT</Link>
                                                </h3>
                                            </div>
                                            <div className="portfolio-two__content-box">
                                                <div className="portfolio-two__icon">
                                                    <Link to="/portfolio-details" className="img-popup"><span className="icon-right-arrow-1"></span></Link>
                                                </div>
                                                <div className="portfolio-two__title-box">
                                                    <h3 className="portfolio-two__title-2">
                                                        <Link to="/portfolio-details">Empowering Businesses with
                                                            Cutting-Edge IT</Link>
                                                    </h3>
                                                    <p className="portfolio-two__text">
                                                        Explore How We've Empowered Businesses with
                                                        Innovative Tech Solutions
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        {/* Portfolio Two Single End */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PortfolioSection;
