import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQ = ({ faqs, title = "Frequently Asked", titleAccent = "Questions", tagline = "FAQS", supportNumber = "+91 8317026385", className = "" }) => {
    // State to track the active accordion item index
    const [activeIndex, setActiveIndex] = useState(0);

    // Toggle logic: if clicking active item, close it; otherwise open new one
    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className={`faq-two ${className}`}>

            <div className="container">
                <div className="row">
                    <div className="col-xl-5">
                        <div className="faq-two__left">
                            <div className="section-title text-left sec-title-animation animation-style2">
                                <div className="section-title__tagline-box">
                                    <div className="section-title__tagline-shape-1"></div>
                                    <span className="section-title__tagline">{tagline}</span>
                                    <div className="section-title__tagline-shape-2"></div>
                                </div>
                                <h2 className="section-title__title title-animation">{title} <span>{titleAccent}</span></h2>
                            </div>
                            <p className="faq-two__text">Get answers to the most common questions <br />about our products, services, and policies.</p>
                            <div className="faq-two__bdr"></div>
                            <div className="faq-two__contact">
                                <div className="icon">
                                    <span className="icon-customer-service-headset"></span>
                                </div>
                                <div className="content">
                                    <span>Get Support</span>
                                    <p><a href={`tel:${supportNumber}`}>{supportNumber}</a></p>
                                </div>
                            </div>
                            <div className="faq-two__btn-box">
                                <Link to="/contact" className="thm-btn">Get in Touch<span className="icon-right-arrow"></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-7">
                        <div className="faq-two__right">
                            <div className="accrodion-grp" data-grp-name="faq-one-accrodion">
                                {faqs.map((faq, index) => (
                                    <div key={index} className={`accrodion ${activeIndex === index ? 'active' : ''}`}>
                                        <div
                                            className="accrodion-title"
                                            onClick={() => toggleAccordion(index)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <h4>{faq.question}</h4>
                                        </div>
                                        <div
                                            className="accrodion-content"
                                            style={{ display: activeIndex === index ? 'block' : 'none' }}
                                        >
                                            <div className="inner">
                                                <p className="accrodion-content__text-1">{faq.answer1 || faq.answer}</p>
                                                {faq.answer2 && <p className="accrodion-content__text-2">{faq.answer2}</p>}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
