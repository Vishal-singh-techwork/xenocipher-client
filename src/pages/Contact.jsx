import React from 'react';
import PageHeader from '../components/PageHeader';
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import SEO from '../components/SEO';
import FAQSection from '../components/FAQSection';

const Contact = () => {
    const customFaqs = [
        {
            question: "How long will it take to get my project done?",
            answer: "The timeline depends on the project's complexity and requirements. We work closely with you to establish a realistic schedule and ensure timely delivery."
        },
        {
            question: "What is the cost of your services?",
            answer: "Our pricing is tailored to the specific needs of each project. We offer competitive rates and transparent billing. Contact us for a detailed quote."
        },
        {
            question: "Do you offer post-launch support?",
            answer: "Yes, we provide ongoing support and maintenance to ensure your solution continues to perform optimally after launch."
        },
        {
            question: "Can you update our existing website or software?",
            answer: "Absolutely. We can analyze your current systems and implement updates or complete overhauls to improve performance and functionality."
        }
    ];

    return (
        <>
            <SEO title="Contact Us" />
            <PageHeader title="Contact Us" />

            {/* Contact One Start */}
            <section className="contact-one">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-4 col-lg-5">
                            <div className="contact-one__left">
                                <div className="section-title text-left sec-title-animation animation-style2">
                                    <div className="section-title__tagline-box">
                                        <div className="section-title__tagline-shape-1"></div>
                                        <span className="section-title__tagline">Contact Us</span>
                                        <div className="section-title__tagline-shape-2"></div>
                                    </div>
                                    <h2 className="section-title__title title-animation">
                                        Get in Touch <span>with Us</span>
                                    </h2>
                                </div>
                                <p className="contact-one__text">
                                    We are here to answer any questions you may have about our
                                    experiences. Reach out to us and we'll respond as soon as we can.
                                </p>
                                <ul className="contact-one__contact-list list-unstyled">
                                    <li>
                                        <div className="icon">
                                            <span className="icon-pin"></span>
                                        </div>
                                        <div className="content">
                                            <p>Moolchand Tower, Sector 22, Noida, India</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="icon-search-mail"></span>
                                        </div>
                                        <div className="content">
                                            <p>
                                                <a href="mailto:info@xenocipher.com">info@xenocipher.com</a>
                                            </p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="icon-phone-call"></span>
                                        </div>
                                        <div className="content">
                                            <p><a href="tel:+918317026385">+91 8317026385</a></p>
                                        </div>
                                    </li>
                                </ul>
                                <div className="contact-one__social">
                                    <a href="#"><span className="icon-facebook"></span></a>
                                    <a href="#"><span className="icon-dribble"></span></a>
                                    <a href="#"><span className="icon-linkedin"></span></a>
                                    <a href="#"><span className="icon-pinterest"></span></a>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-8 col-lg-7">
                            <div className="contact-one__right">
                                <div className="contact-one__form-box">
                                    <form
                                        className="contact-form-validated contact-one__form"
                                        action="assets/inc/sendemail.php"
                                        method="post"
                                        noValidate="novalidate"
                                    >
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
                                                        <span className="icon-search-mail"></span>
                                                    </div>
                                                    <input type="email" name="email" placeholder="example@gmail.com" required="" />
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6">
                                                <h4 className="contact-one__input-title">Phone Number</h4>
                                                <div className="contact-one__input-box">
                                                    <div className="contact-one__input-icon">
                                                        <span className="icon-phone-call"></span>
                                                    </div>
                                                    <input type="text" name="phone" placeholder="+1 (00) 0123 456 789" />
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6">
                                                <h4 className="contact-one__input-title">Subject</h4>
                                                <div className="contact-one__input-box">
                                                    <div className="contact-one__input-icon">
                                                        <span className="icon-folder"></span>
                                                    </div>
                                                    <input type="text" name="subject" placeholder="Select Subject" />
                                                </div>
                                            </div>
                                            <div className="col-xl-12">
                                                <h4 className="contact-one__input-title">Inquiry about </h4>
                                                <div className="contact-one__input-box text-message-box">
                                                    <div className="contact-one__input-icon">
                                                        <span className="icon-edit"></span>
                                                    </div>
                                                    <textarea name="message" placeholder="Write your message"></textarea>
                                                </div>
                                                <div className="contact-one__btn-box">
                                                    <button type="submit" className="thm-btn">
                                                        <span>Submit Now</span>
                                                        <i className="icon-right-arrow"></i>
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="result mt-2"></div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Contact One End */}

            {/* Google Map Start */}
            <section className="google-map">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.580479708761!2d77.34685331508215!3d28.582357982437654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce51dae8e9c2f%3A0xe542617f1a3b5a1!2sMoolchand%20Tower%2C%20Sector%2022%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1682627938367!5m2!1sen!2sin"
                    className="google-map__one"
                    allowFullScreen=""
                    title="Xenocipher Location"
                ></iframe>
            </section>
            {/* Google Map End */}

            <FAQSection faqs={customFaqs} />

            <NewsletterSection />
        </>
    );
};

export default Contact;