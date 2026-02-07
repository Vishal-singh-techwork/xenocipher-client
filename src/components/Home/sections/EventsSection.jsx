import React from 'react';
import { Link } from 'react-router-dom';

const EventsSection = () => {
    return (
        <section className="event-one">
            <div className="event-one__shape-1 float-bob-y">
                <img src="/assets/images/shapes/event-one-shape-1.png" alt="" />
            </div>
            <div className="event-one__shape-2 float-bob-x">
                <img src="/assets/images/shapes/event-one-shape-2.png" alt="" />
            </div>
            <div className="event-one__shape-3"></div>
            <div className="event-one__shape-4"></div>
            <div className="event-one__shape-2"></div>
            <div className="container">
                <div className="event-one__top">
                    <div className="section-title text-left sec-title-animation animation-style2">
                        <div className="section-title__tagline-box">
                            <div className="section-title__tagline-shape-1"></div>
                            <span className="section-title__tagline">Upcoming Events</span>
                            <div className="section-title__tagline-shape-2"></div>
                        </div>
                        <h2 className="section-title__title title-animation">
                            Exciting Events <span>on the </span> <span>Horizon</span>
                        </h2>
                    </div>
                    <div className="event-one__top-btn-box">
                        <Link to="/contact" className="thm-btn">Contact Us<span className="icon-right-arrow"></span></Link>
                    </div>
                </div>
                <div className="event-one__bottom">
                    <div className="row">
                        <div className="col-xl-5">
                            <div className="event-one__left wow slideInLeft" data-wow-delay="100ms"
                                data-wow-duration="2500ms">
                                <div className="event-one__img">
                                    <img src="/assets/images/resources/event-one-img-1.jpg" alt="" />
                                    <div className="event-one__video-link">
                                        <a href="https://www.youtube.com/watch?v=Get7rqXYrbQ" className="video-popup">
                                            <div className="event-one__video-icon">
                                                <span className="fa fa-play"></span>
                                                <i className="ripple"></i>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-7">
                            <div className="event-one__right">
                                {/* Event One Single Start */}
                                <div className="event-one__single wow fadeInLeft" data-wow-delay="100ms">
                                    <div className="event-one__title-and-countdown-box">
                                        <div className="event-one__title">
                                            <h5><Link to="/contact">Innovation Meets</Link></h5>
                                            <p>It is a long established fact that a reader will</p>
                                        </div>
                                        <div className="event-one__countdown-box">
                                            <div className="timer-box clearfix">
                                                <div className="countdown-timer">
                                                    <div className="default-coundown">
                                                        <div className="default-coundown-box">
                                                            <div className="countdown event-one-countdown"
                                                                data-countdown-time="2025/05/28"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="event-one__meta-and-btn-box">
                                        <ul className="event-one__meta list-unstyled">
                                            <li>
                                                <a href="#"><span className="icon-pin"></span>1629 N. Dixie
                                                    Avenue</a>
                                            </li>
                                            <li>
                                                <a href="#"><span className="icon-calendar"></span>March 18,
                                                    2025</a>
                                            </li>
                                        </ul>
                                        <div className="event-one__btn-box">
                                            <Link to="/contact" className="event-one__btn">Book Seat<span
                                                className="icon-right-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                                {/* Event One Single End */}
                                {/* Event One Single Start */}
                                <div className="event-one__single wow fadeInRight" data-wow-delay="200ms">
                                    <div className="event-one__title-and-countdown-box">
                                        <div className="event-one__title">
                                            <h5>
                                                <Link to="/contact">Unlock Your Potential</Link>
                                            </h5>
                                            <p>It is a long established fact that a reader will</p>
                                        </div>
                                        <div className="event-one__countdown-box">
                                            <div className="timer-box clearfix">
                                                <div className="countdown-timer">
                                                    <div className="default-coundown">
                                                        <div className="default-coundown-box">
                                                            <div className="countdown event-one-countdown"
                                                                data-countdown-time="2025/07/28"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="event-one__meta-and-btn-box">
                                        <ul className="event-one__meta list-unstyled">
                                            <li>
                                                <a href="#"><span className="icon-pin"></span>1629 N. Dixie
                                                    Avenue</a>
                                            </li>
                                            <li>
                                                <a href="#"><span className="icon-calendar"></span>March 25,
                                                    2025</a>
                                            </li>
                                        </ul>
                                        <div className="event-one__btn-box">
                                            <Link to="/contact" className="event-one__btn">Book Seat<span
                                                className="icon-right-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                                {/* Event One Single End */}
                                {/* Event One Single Start */}
                                <div className="event-one__single wow fadeInLeft" data-wow-delay="300ms">
                                    <div className="event-one__title-and-countdown-box">
                                        <div className="event-one__title">
                                            <h5><Link to="/contact">Tech Talks Live</Link></h5>
                                            <p>It is a long established fact that a reader will</p>
                                        </div>
                                        <div className="event-one__countdown-box">
                                            <div className="timer-box clearfix">
                                                <div className="countdown-timer">
                                                    <div className="default-coundown">
                                                        <div className="default-coundown-box">
                                                            <div className="countdown event-one-countdown"
                                                                data-countdown-time="2025/09/28"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="event-one__meta-and-btn-box">
                                        <ul className="event-one__meta list-unstyled">
                                            <li>
                                                <a href="#"><span className="icon-pin"></span>1629 N. Dixie
                                                    Avenue</a>
                                            </li>
                                            <li>
                                                <a href="#"><span className="icon-calendar"></span>March 30,
                                                    2025</a>
                                            </li>
                                        </ul>
                                        <div className="event-one__btn-box">
                                            <Link to="/contact" className="event-one__btn">Book Seat<span
                                                className="icon-right-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                                {/* Event One Single End */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventsSection;
