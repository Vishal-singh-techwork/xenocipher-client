import React from 'react';

const ContactSection = () => {
    return (
        <section className="contact-two">
            <ul className="contact-two__sliding-text-list list-unstyled marquee_mode-2">
                <li>
                    <h2 data-hover="Branding" className="contact-two__sliding-text-title">
                        GET IN TOUCH *
                    </h2>
                </li>
                <li>
                    <h2 data-hover="Branding" className="contact-two__sliding-text-title">
                        GET IN TOUCH *
                    </h2>
                </li>
                <li>
                    <h2 data-hover="Branding" className="contact-two__sliding-text-title">
                        GET IN TOUCH *
                    </h2>
                </li>
            </ul>
            <div className="contact-two__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/contact-two-bg.jpg)' }}></div>
            <div className="contact-two__shape-1 float-bob-y">
                <img src="/assets/images/shapes/contact-two-shape-1.png" alt="" />
            </div>
            <div className="contact-two__shape-2"></div>
            <div className="container">
                <div className="row">
                    <div className="col-xl-6">
                        <div className="contact-two__left">
                            <div className="section-title text-left sec-title-animation animation-style2">
                                <div className="section-title__tagline-box">
                                    <div className="section-title__tagline-shape-1"></div>
                                    <span className="section-title__tagline">Get In Touch</span>
                                    <div className="section-title__tagline-shape-2"></div>
                                </div>
                                <h2 className="section-title__title title-animation">
                                    Conversation <span>– Reach</span><br /><span>Out Anytime</span>
                                </h2>
                            </div>
                            <p className="contact-two__text">
                                We're here to listen! Whether you have<br />
                                questions, feedback, or just want to say hello,<br />
                                feel free to reach out.
                            </p>
                            <ul className="contact-two__contact-list list-unstyled">
                                <li>
                                    <div className="icon">
                                        <span className="icon-mail"></span>
                                    </div>
                                    <div className="content">
                                        <span>Email Us</span>
                                        <p>
                                            <a href="mailto:info@domain.com">info@domain.com</a>
                                        </p>
                                    </div>
                                </li>
                                <li>
                                    <div className="icon">
                                        <span className="icon-phone-call"></span>
                                    </div>
                                    <div className="content">
                                        <span>Contact US</span>
                                        <p><a href="tel:9900567780"> 99 (00) 567 780</a></p>
                                    </div>
                                </li>
                                <li>
                                    <div className="icon">
                                        <span className="icon-pin"></span>
                                    </div>
                                    <div className="content">
                                        <span>Our Address</span>
                                        <p>1629 N. Dixie Avenue, Kentucky, 42701</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="contact-two__right wow slideInRight" data-wow-delay="100ms"
                            data-wow-duration="2500ms">
                            <form className="contact-form-validated contact-one__form"
                                action="" method="post"
                                noValidate="novalidate">
                                <div className="row">
                                    <div className="col-xl-6 col-lg-6">
                                        <h4 className="contact-one__input-title">Full Name</h4>
                                        <div className="contact-one__input-box">
                                            <div className="contact-one__input-icon">
                                                <span className="icon-user-1"></span>
                                            </div>
                                            <input type="text" name="name" placeholder="Thomas Alison" required="" />
                                        </div>
                                    </div>
                                    <div className="col-xl-6 col-lg-6">
                                        <h4 className="contact-one__input-title">Email Address</h4>
                                        <div className="contact-one__input-box">
                                            <div className="contact-one__input-icon">
                                                <span className="icon-email"></span>
                                            </div>
                                            <input type="email" name="email" placeholder="thomas@domain.com"
                                                required="" />
                                        </div>
                                    </div>
                                    <div className="col-xl-6 col-lg-6">
                                        <h4 className="contact-one__input-title">Phone Number</h4>
                                        <div className="contact-one__input-box">
                                            <div className="contact-one__input-icon">
                                                <span className="icon-phone-call"></span>
                                            </div>
                                            <input type="text" name="Phone" placeholder=" 12 (00) 123 4567 890"
                                                required="" />
                                        </div>
                                    </div>
                                    <div className="col-xl-6 col-lg-6">
                                        <h4 className="contact-one__input-title">Subject</h4>
                                        <div className="contact-one__input-box">
                                            <div className="select-box">
                                                <select className="selectmenu wide" defaultValue="Thomas Alison">
                                                    <option>Thomas Alison</option>
                                                    <option>Type Of Service 01</option>
                                                    <option>Type Of Service 02</option>
                                                    <option>Type Of Service 03</option>
                                                    <option>Type Of Service 04</option>
                                                    <option>Type Of Service 05</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <h4 className="contact-one__input-title">Inquiry about</h4>
                                    <div className="contact-one__input-box text-message-box">
                                        <div className="contact-one__input-icon">
                                            <span className="icon-edit"></span>
                                        </div>
                                        <textarea name="message" placeholder="Write your message"></textarea>
                                    </div>
                                    <div className="contact-one__btn-box">
                                        <button type="submit" className="thm-btn">
                                            <span>Submit Now</span><i className="icon-right-arrow"></i>
                                        </button>
                                    </div>
                                </div>
                            </form>
                            <div className="result"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
