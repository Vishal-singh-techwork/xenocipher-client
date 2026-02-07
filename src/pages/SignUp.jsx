import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import NewsletterSection from '../components/Home/sections/NewsletterSection';

const SignUp = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle sign up logic here
        console.log('Sign up submitted:', formData);
    };

    return (
        <>
            <SEO title="Sign Up" />

            {/* Page Header */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2 className="title-animation">Sign UP</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Sign UP</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sign Up Form */}
            <section className="sign-up-one">
                <div className="container">
                    <div className="sign-up-one__form">
                        <div className="inner-title text-center">
                            <h2 className="title-animation">Sign Up</h2>
                        </div>
                        <form id="sign-up-one__form" name="sign-up-one_form" onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="form-group">
                                        <div className="input-box">
                                            <input
                                                type="text"
                                                name="name"
                                                id="formName"
                                                placeholder="Name..."
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <div className="form-group">
                                        <div className="input-box">
                                            <input
                                                type="email"
                                                name="email"
                                                id="formEmail"
                                                placeholder="Email..."
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <div className="form-group">
                                        <div className="input-box">
                                            <input
                                                type="text"
                                                name="phone"
                                                id="formPhone"
                                                placeholder="Phone..."
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <div className="form-group">
                                        <div className="input-box">
                                            <input
                                                type="password"
                                                name="password"
                                                id="formPassword"
                                                placeholder="Password..."
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <div className="form-group">
                                        <button className="thm-btn" type="submit" data-loading-text="Please wait...">
                                            Sign UP
                                            <span className="icon-right-arrow"></span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="google-facebook">
                                <a href="https://www.google.com/" target="_blank" rel="noopener noreferrer">
                                    <div className="icon">
                                        <img src="assets/images/icon/icon-google-2.png" alt="Google" />
                                    </div>
                                    Continue with Google
                                </a>
                                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                                    <div className="icon">
                                        <img src="assets/images/icon/icon-facebook.png" alt="Facebook" />
                                    </div>
                                    Continue with Facebook
                                </a>
                            </div>
                            <div className="create-account text-center">
                                <p>Already have an account? <Link to="/login">Login Here</Link></p>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            <NewsletterSection />
        </>
    );
};

export default SignUp;
