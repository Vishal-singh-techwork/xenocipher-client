import React from 'react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import NewsletterSection from '../components/Home/sections/NewsletterSection';

const TermsConditions = () => {
    return (
        <>
            <SEO title="Terms and Conditions | Xenocipher" />
            <PageHeader title="Terms and Conditions" />

            <section className="terms-conditions privacy-policy-page">
                <div className="container">
                    <div className="privacy-policy-page__content">
                        <h1>Terms and Conditions</h1>

                        <h2>1. Introduction</h2>
                        <p>
                            Welcome to Xenocipher. These Terms and Conditions govern your use of our website and services.
                            By accessing or using our services, you agree to be bound by these terms. If you do not agree with any part of these terms, you must not use our services.
                        </p>

                        <h2>2. Services</h2>
                        <p>
                            Xenocipher provides IT solutions, including software development, AI & Machine Learning, IoT systems, and related consultancy services.
                            The specific deliverables and scope of work will be defined in individual service agreements or project contracts.
                        </p>

                        <h2>3. Intellectual Property</h2>
                        <p>
                            All content on this website, including text, graphics, logos, and software, is the property of Xenocipher or its licensors and is protected by copyright and other intellectual property laws.
                            You may not reproduce, distribute, or create derivative works without our express written consent.
                        </p>

                        <h2>4. User Responsibilities</h2>
                        <p>
                            You agree to use our services only for lawful purposes and in accordance with these Terms. You must not:
                        </p>
                        <ul>
                            <li>Use our services in any way that violates applicable laws or regulations.</li>
                            <li>Attempt to gain unauthorized access to our systems or networks.</li>
                            <li>Engage in any conduct that disrupts or interferes with our services.</li>
                        </ul>

                        <h2>5. Limitation of Liability</h2>
                        <p>
                            To the maximum extent permitted by law, Xenocipher shall not be liable for any indirect, incidental, special, consequential, or punitive damages,
                            or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses.
                        </p>

                        <h2>6. Governing Law</h2>
                        <p>
                            These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles.
                        </p>

                        <h2>7. Changes to Terms</h2>
                        <p>
                            We reserve the right to modify these Terms at any time. We will indicate the date of the last revision at the top of this page.
                            Your continued use of our services after any such changes constitutes your acceptance of the new Terms.
                        </p>

                        <h2>8. Contact Us</h2>
                        <p>
                            If you have any questions about these Terms, please contact us at <a href="mailto:info@xenocipher.com">info@xenocipher.com</a>.
                        </p>
                    </div>
                </div>
            </section>

            <NewsletterSection />
        </>
    );
};

export default TermsConditions;
