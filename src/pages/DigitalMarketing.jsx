import React, { useEffect } from 'react';
import ServiceLayout from '../components/ServiceLayout';
import SlidingText from '../components/SlidingText';
import CounterOne from '../components/CounterOne';
import ServicesOne from '../components/ServicesOne';
import SEO from '../components/SEO';
import {
    reinitializeCarousels,
    initializeOdometer,
    initializeTabs,
    cleanupTheme
} from '../utils/themeHelpers';

import IntroSection from '../components/Services/DigitalMarketing/IntroSection';
import ServiceFeatures from '../components/Services/DigitalMarketing/ServiceFeatures';
import StrategySection from '../components/Services/DigitalMarketing/StrategySection';
import GrowthSection from '../components/Services/DigitalMarketing/GrowthSection';
import CTASection from '../components/Services/DigitalMarketing/CTASection';
import NewsletterSection from '../components/Services/DigitalMarketing/NewsletterSection';
import PortfolioSection from '../components/PortfolioSection';
import FAQ from '../components/FAQ';

const DigitalMarketing = () => {
    useEffect(() => {
        reinitializeCarousels();
        initializeOdometer();
        initializeTabs();
        return () => {
            cleanupTheme();
        };
    }, []);

    const faqs = [
        {
            question: "How do you measure marketing success?",
            answer: "We focus on transparent metrics including conversion rates, ROI, customer acquisition cost (CAC), and organic search growth."
        },
        {
            question: "Is SEO a one-time process?",
            answer: "SEO is an ongoing effort. We provide continuous monitoring, content optimization, and technical audits to maintain and improve your rankings."
        },
        {
            question: "Do you handle social media management?",
            answer: "Yes, we create and manage data-driven social media strategies that engage your audience and build brand authority across all major platforms."
        }
    ];

    return (
        <>
            <SEO
                title="Digital Marketing Services | Xenocipher"
                description="Grow your brand with our data-driven digital marketing services. SEO, social media marketing, and performance marketing strategies."
                keywords="digital marketing, SEO, performance marketing, brand growth"
                canonicalUrl="http://localhost:5173/digital-marketing"
            />
            <ServiceLayout
                title="Digital Marketing"
                description="Elevate your brand with precision marketing. We combine creative strategy with deep data analytics to deliver growth and high-impact digital presence."
                activeServiceUrl="/digital-marketing"
                faqs={faqs}
                topContent={<ServicesOne />}
                middleContent={
                    <>
                        <SlidingText />
                        <CounterOne />
                    </>
                }
                bottomContent={
                    <>
                        <PortfolioSection />
                        <FAQ faqs={faqs} />
                        <NewsletterSection />
                    </>
                }
            >
                <IntroSection />
                <ServiceFeatures />
                <StrategySection />
                <GrowthSection />
                <CTASection />
            </ServiceLayout>
        </>
    );
};

export default DigitalMarketing;
