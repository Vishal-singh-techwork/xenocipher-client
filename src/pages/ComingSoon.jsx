import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const ComingSoon = () => {
    return (
        <>
            <SEO title="Coming Soon" />

            {/* Page Header */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(assets/images/backgrounds/page-header-bg-1-1.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__content">
                        <ul className="thm-breadcrumb list-unstyled">
                            <li><Link to="/">Home</Link></li>
                            <li><span>Coming Soon</span></li>
                        </ul>
                        <h2>Coming Soon</h2>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="contact-one">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xl-8 col-lg-10">
                            <div className="contact-one__content text-center">
                                <div className="sec-title">
                                    <div className="sec-title__tagline">
                                        <span className="sec-title__tagline__left"></span>
                                        Stay Tuned
                                        <span className="sec-title__tagline__right"></span>
                                    </div>
                                    <h2 className="sec-title__title">We Are Launching Soon</h2>
                                    <p className="sec-title__text mt-4">
                                        We're currently working on this page. Please check back later for updates.
                                        In the meantime, you can explore our other services or contact us for more information.
                                    </p>
                                </div>
                                <div className="contact-one__btn-box mt-5">
                                    <Link to="/" className="thm-btn contact-one__btn">Back to Home</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ComingSoon;
