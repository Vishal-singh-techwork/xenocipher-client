import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="site-footer-two">
            <div className="site-footer-two__shape-1"></div>
            <div className="site-footer-two__shape-2"></div>
            <div className="site-footer-two__shape-3"></div>
            <div className="site-footer-two__top">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="100ms">
                            <div className="site-footer-two__about">
                                <div className="site-footer-two__logo">
                                    <Link to="/"><img src="/assets/logo/xenocipher-logo.png" alt="" style={{ width: '220px', height: 'auto' }} /></Link>
                                </div>
                                <ul className="list-unstyled site-footer-two__contact-list">
                                    <li>
                                        <div className="site-footer-two__contact-icon">
                                            <span className="icon-contact"></span>
                                        </div>
                                        <div className="site-footer-two__contact-content">
                                            <h5 className="site-footer-two__contact-title">
                                                Contact Info
                                            </h5>
                                            <p className="site-footer-two__contact-info">
                                                <a href="mailto:info@xenocipher.com" className="site-footer-two__contact-mail">info@xenocipher.com</a>
                                                <a href="tel:918317026385" className="site-footer-two__contact-phone">+91 8317026385</a>
                                            </p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="site-footer-two__contact-icon">
                                            <span className="icon-pin"></span>
                                        </div>
                                        <div className="site-footer-two__contact-content">
                                            <h5 className="site-footer-two__contact-title">Location</h5>
                                            <p className="site-footer-two__contact-info">
                                                Moolchand Tower, Sector 22, <br />
                                                Noida, UP, India, 201301
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-2 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="200ms">
                            <div className="footer-widget-two__quick-links">
                                <h4 className="footer-widget-two__title">Pages</h4>
                                <ul className="footer-widget-two__quick-links-list list-unstyled">
                                    <li>
                                        <Link to="/"><span className="icon-right-arrow-2"></span>Home</Link>
                                    </li>
                                    <li>
                                        <Link to="/about"><span className="icon-right-arrow-2"></span>About Us</Link>
                                    </li>
                                    <li>
                                        <Link to="/coming-soon"><span className="icon-right-arrow-2"></span>Pricing</Link>
                                    </li>
                                    <li>
                                        <Link to="/coming-soon"><span className="icon-right-arrow-2"></span>Portfolio</Link>
                                    </li>
                                    <li>
                                        <Link to="/blog"><span className="icon-right-arrow-2"></span>Blogs</Link>
                                    </li>
                                    <li>
                                        <Link to="/contact"><span className="icon-right-arrow-2"></span>Careers</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="300ms">
                            <div className="footer-widget-two__support">
                                <h4 className="footer-widget-two__title">Support</h4>
                                <ul className="footer-widget-two__quick-links-list list-unstyled">
                                    <li>
                                        <Link to="/terms-conditions"><span className="icon-right-arrow-2"></span>Terms &
                                            Condition</Link>
                                    </li>
                                    <li>
                                        <Link to="/faq"><span className="icon-right-arrow-2"></span>FAQs</Link>
                                    </li>
                                    <li>
                                        <Link to="/contact"><span className="icon-right-arrow-2"></span>Contact Us</Link>
                                    </li>
                                    <li>
                                        <Link to="/coming-soon"><span className="icon-right-arrow-2"></span>404 Page</Link>
                                    </li>
                                    <li>
                                        <Link to="/contact"><span className="icon-right-arrow-2"></span>Live Chat</Link>
                                    </li>
                                    <li>
                                        <Link to="/services"><span className="icon-right-arrow-2"></span>Our Services</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="400ms">
                            <div className="footer-widget-two__services">
                                <h4 className="footer-widget-two__title">Our Services</h4>
                                <ul className="footer-widget-two__quick-links-list list-unstyled">
                                    <li>
                                        <Link to="/services"><span className="icon-right-arrow-2"></span>UI/UX Design</Link>
                                    </li>
                                    <li>
                                        <Link to="/software-development"><span className="icon-right-arrow-2"></span>Website
                                            Design</Link>
                                    </li>
                                    <li>
                                        <Link to="/software-development"><span className="icon-right-arrow-2"></span>Web
                                            Development</Link>
                                    </li>
                                    <li>
                                        <Link to="/services"><span className="icon-right-arrow-2"></span>Product
                                            Design</Link>
                                    </li>
                                    <li>
                                        <Link to="/digital-marketing"><span className="icon-right-arrow-2"></span>Online
                                            Branding</Link>
                                    </li>
                                    <li>
                                        <Link to="/digital-marketing"><span className="icon-right-arrow-2"></span>Personal
                                            Branding</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="site-footer-two__bottom">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="site-footer-two__bottom-inner">
                                <div className="site-footer-two__copyright">
                                    <p className="site-footer-two__copyright-text">
                                        ⓒ Copyright 2026 <Link to="/">Xenocipher</Link> All rights
                                        reserved
                                    </p>
                                </div>
                                <div className="site-footer-two__social-box">
                                    <h4 className="site-footer-two__social-title">Follow Us:</h4>
                                    <div className="site-footer-two__social-box-inner">
                                        <a href="#"><span className="icon-facebook"></span></a>
                                        <a href="#"><span className="icon-dribble"></span></a>

                                        <a href="#"><span className="icon-linkedin"></span></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
