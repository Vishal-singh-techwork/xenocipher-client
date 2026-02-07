import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQSection = ({ faqs }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const defaultFaqs = [
        {
            question: "What services does your IT consultancy agency provide?",
            answer: "We offer a wide range of IT consulting services, including software development, cloud computing solutions, cybersecurity, IT infrastructure management, and digital transformation strategies tailored to your business needs."
        },
        {
            question: "How can IT consulting benefit my business?",
            answer: "Our IT consulting services help businesses improve efficiency, enhance security, reduce operational costs, and stay ahead of technology trends. We provide expert guidance to optimize your IT infrastructure and implement innovative solutions."
        },
        {
            question: "Do you offer customized IT solutions?",
            answer: "Yes, we specialize in delivering customized IT solutions that address your unique business challenges and goals. Our team works closely with you to understand your requirements and develop strategies that drive success."
        },
        {
            question: "How do you ensure data security and compliance?",
            answer: "We prioritize data security and compliance by implementing industry-leading practices and technologies. Our solutions are designed to protect your sensitive information and ensure adherence to relevant regulations and standards."
        }
    ];

    const displayFaqs = faqs || defaultFaqs;

    return (
        <section className="faq-two">
            <div className="container">
                <div className="row">
                    <div className="col-xl-5">
                        <div className="faq-two__left">
                            <div className="section-title text-left sec-title-animation animation-style2">
                                <div className="section-title__tagline-box">
                                    <div className="section-title__tagline-shape-1"></div>
                                    <span className="section-title__tagline">FAQS</span>
                                    <div className="section-title__tagline-shape-2"></div>
                                </div>
                                <h2 className="section-title__title title-animation">
                                    Frequently Asked <span>Questions</span>
                                </h2>
                            </div>
                            <p className="faq-two__text">
                                Get answers to the most common questions <br />about our products, services, and policies.
                            </p>
                            <div className="faq-two__bdr"></div>
                            <div className="faq-two__contact">
                                <div className="icon">
                                    <span className="icon-customer-service-headset"></span>
                                </div>
                                <div className="content">
                                    <span>Get Support</span>
                                    <p><a href="tel:+918317026385">+91 8317026385</a></p>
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
                                {displayFaqs.map((faq, index) => (
                                    <div key={index} className={`accrodion ${activeIndex === index ? 'active' : ''}`}>
                                        <div className="accrodion-title" onClick={() => toggleAccordion(index)} style={{ cursor: 'pointer' }}>
                                            <h4>{faq.question}</h4>
                                        </div>
                                        <div className="accrodion-content" style={{ display: activeIndex === index ? 'block' : 'none' }}>
                                            <div className="inner">
                                                <p className="accrodion-content__text-1">
                                                    {faq.answer}
                                                </p>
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

export default FAQSection;
