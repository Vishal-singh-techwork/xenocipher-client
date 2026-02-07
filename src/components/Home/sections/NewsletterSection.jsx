import React from 'react';

const NewsletterSection = () => {
    return (
        <section className="newsletter-two">
            <div className="newsletter-two__shape-1">
                <img src="/assets/images/shapes/newsletter-two-shape-1.png" alt="" />
            </div>
            <div className="newsletter-two__shape-2 float-bob-x">
                <img src="/assets/images/shapes/newsletter-two-shape-2.png" alt="" />
            </div>
            <div className="container">
                <div className="newsletter-two__inner">
                    <div className="newsletter-two__left">
                        <h2 className="newsletter-two__title">Subcribe to Our Newsletter</h2>
                        <p className="newsletter-two__text">
                            Get the latest SEO tips and software insights straight to your
                            inbox.
                        </p>
                    </div>
                    <div className="newsletter-two__right">
                        <form className="contact-form-validated newsletter-two__form"
                            action="assets/inc/sendemail.php" method="post"
                            noValidate="novalidate">
                            <div className="newsletter-two__input">
                                <input type="email" name="email" placeholder="Enter email address" />
                            </div>
                            <button type="submit" className="thm-btn">
                                Subscribe Now <span className="icon-right-arrow"></span>
                            </button>
                            <div className="checked-box">
                                <input type="checkbox" name="skipper1" id="skipper" defaultChecked="" />
                                <label htmlFor="skipper"><span></span>by Subscribing. Your Accept Privacy
                                    policy</label>
                            </div>
                            <div className="result"></div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsletterSection;
