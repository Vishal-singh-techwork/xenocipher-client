import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <header className="main-header-two">
            <div className="main-menu-two__top">
                <div className="main-menu-two__top-inner">
                    <p className="main-menu-two__top-text">
                        Leading provider of AI-embedded IoT security systems & solutions
                    </p>
                    <ul className="list-unstyled main-menu-two__contact-list">
                        <li>
                            <div className="icon">
                                <i className="icon-pin"></i>
                            </div>
                            <div className="text">
                                <p>Moolchand Tower, Sector 22, Noida, India</p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <i className="icon-search-mail"></i>
                            </div>
                            <div className="text">
                                <p>
                                    <a href="mailto:info@xenocipher.com">info@xenocipher.com</a>
                                </p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <i className="icon-phone-call"></i>
                            </div>
                            <div className="text">
                                <p><a href="tel:+918317026385">+91 8317026385</a></p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
            <nav className="main-menu main-menu-two">
                <div className="main-menu-two__wrapper">
                    <div className="main-menu-two__wrapper-inner">
                        <div className="main-menu-two__left">
                            <div className="main-menu-two__logo">
                                <Link to="/"><img src="/assets/logo/xenocipher-logo.png" alt="logo" style={{ width: '240px', height: 'auto' }} /></Link>
                            </div>
                        </div>
                        <div className="main-menu-two__main-menu-box">
                            <a href="#" className="mobile-nav__toggler"><i className="fa fa-bars"></i></a>
                            <ul className="main-menu__list">
                                <li>
                                    <Link to="/">Home </Link>
                                </li>
                                <li className="dropdown">
                                    <a href="#">Services</a>
                                    <ul className="shadow-box">
                                        <li><Link to="/software-development">Software Development</Link></li>
                                        <li>
                                            <Link to="/industrial-technology">Industrial & AI-Driven IoT Solutions</Link>
                                        </li>
                                        <li>
                                            <Link to="/embedded-engineering">Embedded Engineering</Link>
                                        </li>
                                        <li>
                                            <Link to="/automation-technology">Automation & Smart Systems</Link>
                                        </li>
                                        <li>
                                            <Link to="/ai-and-ml-technology">AI & Machine Learning</Link>
                                        </li>
                                        <li>
                                            <Link to="/data-science-and-analytics">Data Science & Analytics</Link>
                                        </li>
                                        <li>
                                            <Link to="/digital-marketing">Digital Marketing</Link>
                                        </li>
                                    </ul>
                                </li>
                                <li className="dropdown">
                                    <a href="#">Industries</a>
                                    <ul className="shadow-box">
                                        <li><Link to="/manufacturing">Manufacturing</Link></li>
                                        <li>
                                            <Link to="/smart-cities">Smart Cities</Link>
                                        </li>
                                        <li>
                                            <Link to="/healthcare">Healthcare</Link>
                                        </li>
                                        <li>
                                            <Link to="/e-commerce">E-Commerce</Link>
                                        </li>
                                        <li>
                                            <Link to="/robotics-and-automation">Robotics & Automation</Link>
                                        </li>
                                        <li>
                                            <Link to="/education-and-e-learning">Education & E-Learning</Link>
                                        </li>
                                        <li>
                                            <Link to="/construction-equipments">Construction Equipements</Link>
                                        </li>
                                        <li>
                                            <Link to="/security-and-surveillance">Security and Surveillance</Link>
                                        </li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="/products">Products</Link>
                                </li>
                                <li className="dropdown">
                                    <a href="#">Blog</a>
                                    <ul className="shadow-box">
                                        <li><Link to="/blog">Blog</Link></li>
                                        <li><Link to="/blog-carousel">Blog Carousel</Link></li>
                                        <li><Link to="/blog-list">Blog List</Link></li>
                                        <li><Link to="/blog-list-2">Blog List Two</Link></li>
                                        <li><Link to="/blog-details">Blog Details</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="/contact">Contact</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="main-menu-two__right">
                            <div className="main-menu-two__search-box">
                                <a href="#"
                                    className="main-menu-two__search searcher-toggler-box icon-search-interface-symbol"></a>
                            </div>
                            <div className="main-menu-two__btn-box">
                                <Link to="/contact" className="thm-btn">Get in Touch<span
                                    className="icon-right-arrow"></span></Link>
                            </div>
                            <div className="main-menu-two__nav-sidebar-icon">
                                <a className="navSidebar-button" href="#">
                                    <span className="icon-dots-menu-one"></span>
                                    <span className="icon-dots-menu-two"></span>
                                    <span className="icon-dots-menu-three"></span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;

