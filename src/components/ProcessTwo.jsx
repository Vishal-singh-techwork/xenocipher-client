import React from 'react';

const ProcessTwo = () => {
    return (
        <section className="process-two">
            <div className="process-two__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/process-two-bg.jpg)' }}></div>
            <div className="process-two__bg-shape float-bob-y" style={{ backgroundImage: 'url(/assets/images/shapes/process-two-bg-shape.png)' }}></div>
            <div className="container">
                <div className="section-title text-center sec-title-animation animation-style1">
                    <div className="section-title__tagline-box">
                        <div className="section-title__tagline-shape-1"></div>
                        <span className="section-title__tagline">Working Process</span>
                        <div className="section-title__tagline-shape-2"></div>
                    </div>
                    <h2 className="section-title__title title-animation">
                        Our Seamless Process <br /><span>From Concept to Creation</span>
                    </h2>
                </div>
                <ul className="row list-unstyled">
                    {/* Process Two Single Start */}
                    <li className="col-xl-4 col-lg-4">
                        <div className="process-two__single">
                            <div className="process-two__count"></div>
                            <h3 className="process-two__title">Research & Discovery</h3>
                            <p className="process-two__text">
                                We begin by understanding your needs,<br />
                                goals, and vision. Through brainstorming<br />
                                sessions and strategic planning,
                            </p>
                        </div>
                    </li>
                    {/* Process Two Single End */}
                    {/* Process Two Single Start */}
                    <li className="col-xl-4 col-lg-4">
                        <div className="process-two__single">
                            <div className="process-two__shape-1 float-bob-x">
                                <img src="/assets/images/shapes/process-two-shape-1.png" alt="" />
                            </div>
                            <div className="process-two__shape-2 float-bob-x">
                                <img src="/assets/images/shapes/process-two-shape-2.png" alt="" />
                            </div>
                            <div className="process-two__count"></div>
                            <h3 className="process-two__title">Design and Development</h3>
                            <p className="process-two__text">
                                Once the strategy is in place, we move to<br />
                                designing and developing your vision. Our<br />
                                team collaborates closely to bring your<br />
                                ideas
                            </p>
                        </div>
                    </li>
                    {/* Process Two Single End */}
                    {/* Process Two Single Start */}
                    <li className="col-xl-4 col-lg-4">
                        <div className="process-two__single">
                            <div className="process-two__count"></div>
                            <h3 className="process-two__title">Testing and Launch</h3>
                            <p className="process-two__text">
                                Before going live, we rigorously test to<br />
                                ensure optimal functionality. After<br />
                                thorough quality checks, we launch your<br />
                                project
                            </p>
                        </div>
                    </li>
                    <li>
                        {/* Process Two Single End */}
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default ProcessTwo;
