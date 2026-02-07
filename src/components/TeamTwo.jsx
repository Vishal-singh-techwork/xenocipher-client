import React from 'react';
import { Link } from 'react-router-dom';

const TeamTwo = () => {
    return (
        <section className="team-two">
            <div className="team-two__bg-shape float-bob-y"
                style={{ backgroundImage: 'url(assets/images/shapes/team-two-bg-shape.png)' }}>
            </div>
            <div className="team-two__shape-1"></div>
            <div className="container">
                <div className="row">
                    <div className="col-xl-5">
                        <div className="team-two__left">
                            <div className="section-title text-left sec-title-animation animation-style2">
                                <div className="section-title__tagline-box">
                                    <div className="section-title__tagline-shape-1"></div>
                                    <span className="section-title__tagline">Our Members</span>
                                    <div className="section-title__tagline-shape-2"></div>
                                </div>
                                <h2 className="section-title__title title-animation">Meet Our Team. <span>Get to
                                </span><br /><span>Know the Talented</span>
                                    Minds Behind Our Team</h2>
                            </div>
                            <p className="team-two__text">Our dedicated team combines expertise, <br />creativity, and passion
                                to
                                deliver exceptional<br /> results and ensure your satisfaction every step<br /> of the way.
                            </p>
                        </div>
                    </div>
                    <div className="col-xl-7">
                        <div className="team-two__right">
                            <div className="team-two__carousel owl-theme owl-carousel">
                                {/* Team Two Single Start */}
                                <div className="item">
                                    <div className="team-two__single">
                                        <div className="team-two__img-box">
                                            <div className="team-two__img">
                                                <img src="assets/images/team/team-2-1.jpg" alt="" />
                                            </div>
                                            <div className="team-two__social">
                                                <a href="#"><span className="icon-facebook"></span></a>
                                                <a href="#"><span className="icon-dribble"></span></a>
                                                <a href="#"><span className="icon-linkedin"></span></a>
                                            </div>
                                            <div className="team-two__title-box">
                                                <h3><Link to="/team-details">Sophia Bennett</Link></h3>
                                                <p>CEO & Founder</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Team Two Single End */}
                                {/* Team Two Single Start */}
                                <div className="item">
                                    <div className="team-two__single">
                                        <div className="team-two__img-box">
                                            <div className="team-two__img">
                                                <img src="assets/images/team/team-2-2.jpg" alt="" />
                                            </div>
                                            <div className="team-two__social">
                                                <a href="#"><span className="icon-facebook"></span></a>
                                                <a href="#"><span className="icon-dribble"></span></a>
                                                <a href="#"><span className="icon-linkedin"></span></a>
                                            </div>
                                            <div className="team-two__title-box">
                                                <h3><Link to="/team-details">Liam Johnson</Link></h3>
                                                <p>Operations Manager</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Team Two Single End */}
                                {/* Team Two Single Start */}
                                <div className="item">
                                    <div className="team-two__single">
                                        <div className="team-two__img-box">
                                            <div className="team-two__img">
                                                <img src="assets/images/team/team-2-3.jpg" alt="" />
                                            </div>
                                            <div className="team-two__social">
                                                <a href="#"><span className="icon-facebook"></span></a>
                                                <a href="#"><span className="icon-dribble"></span></a>
                                                <a href="#"><span className="icon-linkedin"></span></a>
                                            </div>
                                            <div className="team-two__title-box">
                                                <h3><Link to="/team-details">Ethan Miller</Link></h3>
                                                <p>Lead Designer</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Team Two Single End */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TeamTwo;
