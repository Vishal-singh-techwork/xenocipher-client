/**
 * Layout Component
 * 
 * Provides the consistent layout structure for all pages including:
 * - Navbar (header navigation)
 * - Footer
 * - Side sidebar widget
 * - Mobile navigation
 * - Search popup
 * - Back to top button
 * - Chatbot widget
 * 
 * This component also handles:
 * - Scroll to top on route changes
 * - Theme re-initialization on navigation
 * - WOW.js animation initialization
 * 
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Page content to be rendered within the layout
 * @returns {JSX.Element} The layout wrapper with all persistent UI elements
 * 
 * @example
 * <Layout>
 *   <HomePage />
 * </Layout>
 */
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Chatbot from './Chatbot';
import { reinitializeCarousels } from '../utils/themeHelpers';

const Layout = ({ children }) => {
    const location = useLocation();

    useEffect(() => {
        // Scroll to top on route change
        window.scrollTo(0, 0);

        // Trigger theme initializations
        reinitializeCarousels();

        // Initialize external scripts if available
        if (window.initXenocipher && window.jQuery) {
            const timer = setTimeout(() => {
                try {
                    window.initXenocipher(window.jQuery);
                } catch (error) {
                    console.error("Error initializing Xenocipher scripts:", error);
                }
            }, 100);
            return () => clearTimeout(timer);
        }

        // Trigger WOW.js initializations if available globally
        if (window.WOW) {
            new window.WOW().init();
        }
    }, [location.pathname]);

    return (
        <>
            {/* Custom Cursor Elements */}
            <div className="custom-cursor__cursor"></div>
            <div className="custom-cursor__cursor-two"></div>

            {/* ============================================ */}
            {/* SIDE SIDEBAR WIDGET */}
            {/* ============================================ */}
            <div className="xs-sidebar-group info-group info-sidebar">
                <div className="xs-overlay xs-bg-black"></div>
                <div className="xs-sidebar-widget">
                    <div className="sidebar-widget-container">
                        <div className="widget-heading">
                            <a href="#" className="close-side-widget">X</a>
                        </div>
                        <div className="sidebar-textwidget">
                            <div className="sidebar-info-contents">
                                <div className="content-inner">
                                    <div className="logo">
                                        <a href="/"><img src="/assets/logo/xenocipher-logo.png" alt="logo" style={{ width: '220px', height: 'auto' }} /></a>
                                    </div>
                                    <div className="content-box">
                                        <h4>About Us</h4>
                                        <p>
                                            Xenocipher is a technology-driven company specializing in AI-powered automation,
                                            Industrial IoT (IIoT), embedded systems, and cybersecurity solutions. We design,
                                            develop, and secure intelligent systems that help businesses automate operations,
                                            protect connected devices, and make data-driven decisions.
                                        </p>
                                    </div>
                                    <div className="form-inner">
                                        <h4>Get a free quote</h4>
                                        <form className="contact-form-validated" onSubmit={(e) => e.preventDefault()}>
                                            <div className="form-group">
                                                <input type="text" name="name" placeholder="Name" required="" />
                                            </div>
                                            <div className="form-group">
                                                <input type="email" name="email" placeholder="Email" required="" />
                                            </div>
                                            <div className="form-group">
                                                <textarea name="message" placeholder="Message..."></textarea>
                                            </div>
                                            <div className="form-group message-btn">
                                                <button type="submit" className="thm-btn form-inner__btn">
                                                    Submit Now<span className="icon-right-arrow"></span>
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ============================================ */}
            {/* MAIN PAGE WRAPPER */}
            {/* ============================================ */}
            <div className="page-wrapper">
                <Navbar />
                {children}
                <Footer />
            </div>

            {/* ============================================ */}
            {/* MOBILE NAVIGATION */}
            {/* ============================================ */}
            <div className="mobile-nav__wrapper">
                <div className="mobile-nav__overlay mobile-nav__toggler"></div>
                <div className="mobile-nav__content">
                    <span className="mobile-nav__close mobile-nav__toggler"><i className="fa fa-times"></i></span>
                    <div className="logo-box">
                        <a href="/" aria-label="logo image"><img src="/assets/logo/xenocipher-logo.png" width="200" alt="" /></a>
                    </div>
                    <div className="mobile-nav__container"></div>
                    <ul className="mobile-nav__contact list-unstyled">
                        <li>
                            <i className="fa fa-envelope"></i>
                            <a href="mailto:info@xenocipher.com">info@xenocipher.com</a>
                        </li>
                        <li>
                            <i className="fas fa-phone"></i>
                            <a href="tel:918317026385">+91 8317026385</a>
                        </li>
                    </ul>
                    <div className="mobile-nav__top">
                        <div className="mobile-nav__social">
                            <a href="#" className="fab fa-twitter"></a>
                            <a href="#" className="fab fa-facebook-square"></a>
                            <a href="#" className="fab fa-pinterest-p"></a>
                            <a href="#" className="fab fa-instagram"></a>
                        </div>
                    </div>
                </div>
            </div>

            {/* ============================================ */}
            {/* SEARCH POPUP */}
            {/* ============================================ */}
            <div className="search-popup">
                <div className="color-layer"></div>
                <button className="close-search">
                    <span className="far fa-times fa-fw"></span>
                </button>
                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <input type="search" name="search-field" value="" placeholder="Search Here" required="" />
                        <button type="submit"><i className="fas fa-search"></i></button>
                    </div>
                </form>
            </div>

            {/* ============================================ */}
            {/* BACK TO TOP BUTTON */}
            {/* ============================================ */}
            <a href="#" data-target="html" className="scroll-to-target scroll-to-top">
                <span className="scroll-to-top__wrapper"><span className="scroll-to-top__inner"></span></span>
                <span className="scroll-to-top__text">Go Back Top</span>
            </a>

            {/* ============================================ */}
            {/* CHATBOT WIDGET */}
            {/* ============================================ */}
            <Chatbot />
        </>
    );
};

export default Layout;
