import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
    return (
        <section className="main-slider-two">
            <div className="swiper-container thm-swiper__slider" data-swiper-options='{"slidesPerView": 1, "loop": true, "effect": "fade", "pagination": {"el": "#main-slider-pagination", "type": "bullets", "clickable": true}, "navigation": {"nextEl": "#main-slider__swiper-button-next", "prevEl": "#main-slider__swiper-button-prev"}, "autoplay": {"delay": 8000}}'>
                <div className="swiper-wrapper">
                    {/* Slide 1 */}
                    <div className="swiper-slide">
                        <div className="main-slider-two__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/slider-2-1.jpg)' }}></div>
                        <ul className="list-unstyled main-slider-two__menu">
                            <li><Link to="/about">Help</Link></li>
                            <li><Link to="/contact">Support</Link></li>
                            <li><Link to="/faq">Faqs</Link></li>
                        </ul>
                        <div className="main-slider-two__social-box">
                            <h4 className="main-slider-two__social-title">Follow Us:</h4>
                            <div className="main-slider-two__social-box-inner">
                                <a href="#"><span className="icon-facebook"></span></a>
                                <a href="#"><span className="icon-dribble"></span></a>
                                <a href="#"><span className="icon-linkedin"></span></a>
                            </div>
                        </div>



                        <div className="main-slider-two__shape-1"></div>
                        <div className="main-slider-two__shape-2 float-bob-x"><img src="/assets/images/shapes/main-slider-two-shape-2.png" alt="" /></div>
                        <div className="main-slider-two__shape-3 float-bob-y"><img src="/assets/images/shapes/main-slider-two-shape-3.png" alt="" /></div>

                        <div className="container">
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="main-slider-two__content">
                                        <div className="main-slider-two__sub-title-box">
                                            <div className="main-slider-two__sub-title-icon"><img src="/assets/images/icon/main-slider-sub-title-icon.png" alt="" /></div>
                                            <p className="main-slider-two__sub-title">IT Solutions Designed for Your Success</p>
                                        </div>
                                        <h2 className="main-slider-two__title">Xenocipher - Smart<br />Engineering for a <br /><span>Connected world</span></h2>
                                        <p className="main-slider-two__text">From strategic Engineering consulting to seamless <br />implementation, we deliver tailored solutions <br />that drive efficiency</p>
                                        <div className="main-slider-two__btns-box">
                                            <div className="main-slider-two__btn-box-1"><Link to="/contact" className="thm-btn">Get Started<span className="icon-right-arrow"></span></Link></div>
                                            <div className="main-slider-two__btn-box-2"><Link to="/about" className="thm-btn">Read More<span className="icon-right-arrow"></span></Link></div>
                                        </div>
                                        <div className="main-slider-two__shield-check-icon"><img src="/assets/images/icon/main-slider-shield-check-icon.png" alt="" /></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Slide 2 */}
                    <div className="swiper-slide">
                        <div className="main-slider-two__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/slider-2-2.jpg)' }}></div>
                        <ul className="list-unstyled main-slider-two__menu">
                            <li><Link to="/about">Help</Link></li>
                            <li><Link to="/contact">Support</Link></li>
                            <li><Link to="/faq">Faqs</Link></li>
                        </ul>
                        <div className="main-slider-two__social-box">
                            <h4 className="main-slider-two__social-title">Follow Us:</h4>
                            <div className="main-slider-two__social-box-inner">
                                <a href="#"><span className="icon-facebook"></span></a>
                                <a href="#"><span className="icon-dribble"></span></a>
                                <a href="#"><span className="icon-linkedin"></span></a>
                            </div>
                        </div>



                        <div className="main-slider-two__shape-1"></div>
                        <div className="main-slider-two__shape-2 float-bob-x"><img src="/assets/images/shapes/main-slider-two-shape-2.png" alt="" /></div>
                        <div className="main-slider-two__shape-3 float-bob-y"><img src="/assets/images/shapes/main-slider-two-shape-3.png" alt="" /></div>

                        <div className="container">
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="main-slider-two__content">
                                        <div className="main-slider-two__sub-title-box">
                                            <div className="main-slider-two__sub-title-icon"><img src="/assets/images/icon/main-slider-sub-title-icon.png" alt="" /></div>
                                            <p className="main-slider-two__sub-title">IT Solutions Designed for Your Success</p>
                                        </div>
                                        <h2 className="main-slider-two__title"><span>Xenocipher -</span> Empowering<br />Innovation Delivering<br />Solutions</h2>
                                        <p className="main-slider-two__text">From strategic Engineering consulting to seamless <br />implementation, we deliver tailored solutions <br />that drive efficiency</p>
                                        <div className="main-slider-two__btns-box">
                                            <div className="main-slider-two__btn-box-1"><Link to="/contact" className="thm-btn">Get Started<span className="icon-right-arrow"></span></Link></div>
                                            <div className="main-slider-two__btn-box-2"><Link to="/about" className="thm-btn">Read More<span className="icon-right-arrow"></span></Link></div>
                                        </div>
                                        <div className="main-slider-two__shield-check-icon"><img src="/assets/images/icon/main-slider-shield-check-icon.png" alt="" /></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Slide 3 */}
                    <div className="swiper-slide">
                        <div className="main-slider-two__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/slider-2-3.jpg)' }}></div>
                        <ul className="list-unstyled main-slider-two__menu">
                            <li><Link to="/about">Help</Link></li>
                            <li><Link to="/contact">Support</Link></li>
                            <li><Link to="/faq">Faqs</Link></li>
                        </ul>
                        <div className="main-slider-two__social-box">
                            <h4 className="main-slider-two__social-title">Follow Us:</h4>
                            <div className="main-slider-two__social-box-inner">
                                <a href="#"><span className="icon-facebook"></span></a>
                                <a href="#"><span className="icon-dribble"></span></a>
                                <a href="#"><span className="icon-linkedin"></span></a>
                            </div>
                        </div>



                        <div className="main-slider-two__shape-1"></div>
                        <div className="main-slider-two__shape-2 float-bob-x"><img src="/assets/images/shapes/main-slider-two-shape-2.png" alt="" /></div>
                        <div className="main-slider-two__shape-3 float-bob-y"><img src="/assets/images/shapes/main-slider-two-shape-3.png" alt="" /></div>

                        <div className="container">
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="main-slider-two__content">
                                        <div className="main-slider-two__sub-title-box">
                                            <div className="main-slider-two__sub-title-icon"><img src="/assets/images/icon/main-slider-sub-title-icon.png" alt="" /></div>
                                            <p className="main-slider-two__sub-title">IT Solutions Designed for Your Success</p>
                                        </div>
                                        <h2 className="main-slider-two__title"><span>Xenocipher -</span> Innovating<br />Your <br /><span>Digital Future</span></h2>
                                        <p className="main-slider-two__text">From strategic Engineering consulting to seamless <br />implementation, we deliver tailored solutions <br />that drive efficiency</p>
                                        <div className="main-slider-two__btns-box">
                                            <div className="main-slider-two__btn-box-1"><Link to="/contact" className="thm-btn">Get Started<span className="icon-right-arrow"></span></Link></div>
                                            <div className="main-slider-two__btn-box-2"><Link to="/about" className="thm-btn">Read More<span className="icon-right-arrow"></span></Link></div>
                                        </div>
                                        <div className="main-slider-two__shield-check-icon"><img src="/assets/images/icon/main-slider-shield-check-icon.png" alt="" /></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="main-slider-two__nav">
                    <div className="swiper-button-prev" id="main-slider__swiper-button-next">
                        <i className="icon-left-arrow"></i>
                    </div>
                    <div className="swiper-button-next" id="main-slider__swiper-button-prev">
                        <i className="icon-right-arrow"></i>
                    </div>
                </div>

                <div id="main-slider-pagination" className="swiper-pagination"></div>

                <div className="brand-two">
                    <div className="brand-two__wrapper">
                        <div className="brand-two__inner">
                            <div className="brand-two__left">
                                <div className="main-slider__trustpilot-box">
                                    <ul className="list-unstyled main-slider__trustpilot-img-list">
                                        <li><div className="main-slider__trustpilot-img"><img src="/assets/images/resources/main-slider-trustpilot-img-1.jpg" alt="" /></div></li>
                                        <li><div className="main-slider__trustpilot-img"><img src="/assets/images/resources/main-slider-trustpilot-img-2.jpg" alt="" /></div></li>
                                    </ul>
                                    <div className="main-slider__trustpilot-content-box">
                                        <div className="main-slider__trustpilot-logo"><img src="/assets/images/resources/main-slider-trustpilot-logo.png" alt="" /></div>
                                        <div className="main-slider__trustpilot-rating-review">
                                            <p className="main-slider__trustpilot-rating">5.0 Excellent</p>
                                            <p className="main-slider__trustpilot-review">Reviews <span className="odometer" data-count="4170">0</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="brand-two__right">
                                <div className="brand-two__carousel owl-theme owl-carousel">
                                    <div className="item"><div className="brand-two__single"><div className="brand-two__img"><img src="/assets/images/brand/brand-1-1.png" alt="" /></div></div></div>
                                    <div className="item"><div className="brand-two__single"><div className="brand-two__img"><img src="/assets/images/brand/brand-1-2.png" alt="" /></div></div></div>
                                    <div className="item"><div className="brand-two__single"><div className="brand-two__img"><img src="/assets/images/brand/brand-1-3.png" alt="" /></div></div></div>
                                    <div className="item"><div className="brand-two__single"><div className="brand-two__img"><img src="/assets/images/brand/brand-1-4.png" alt="" /></div></div></div>
                                    <div className="item"><div className="brand-two__single"><div className="brand-two__img"><img src="/assets/images/brand/brand-1-5.png" alt="" /></div></div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
