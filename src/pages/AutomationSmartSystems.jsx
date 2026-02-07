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

import IntroSection from '../components/Services/AutomationSmartSystems/IntroSection';
import CoreFeatures from '../components/Services/AutomationSmartSystems/CoreFeatures';
import SmartFeaturesSection from '../components/Services/AutomationSmartSystems/SmartFeaturesSection';
import PhilosophySection from '../components/Services/AutomationSmartSystems/PhilosophySection';
import CTASection from '../components/Services/AutomationSmartSystems/CTASection';
import NewsletterSection from '../components/Services/AutomationSmartSystems/NewsletterSection';
import PortfolioSection from '../components/PortfolioSection';
import FAQ from '../components/FAQ';

const AutomationSmartSystems = () => {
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
            question: "What kind of processes can be automated?",
            answer: "We automate a wide range of processes from industrial manufacturing workflows and supply chain logistics to back-office administrative tasks using AI-driven RPA."
        },
        {
            question: "How do smart systems integrate with legacy hardware?",
            answer: "Our smart systems use versatile middleware and IoT gateways to bridge the gap between modern AI controllers and legacy industrial equipment."
        },
        {
            question: "What is the typical ROI for automation?",
            answer: "Most clients see a significant return on investment within 12-18 months through reduced operational costs, minimized errors, and increased throughput."
        }
    ];

    return (
        <>
            <SEO
                title="Automation & Smart Systems | Xenocipher"
                description="Intelligent automation solutions for business and industry. Smart systems, robotics automation, and AI-driven process optimization."
                keywords="automation, smart systems, robotics, AI automation"
                canonicalUrl="http://localhost:5173/automation-and-smart-systems"
            />
            <ServiceLayout
                title="Automation & Smart Systems"
                description="Efficiency at scale. Our intelligent automation and smart system architectures eliminate bottlenecks and empower your organization with autonomous capabilities."
                activeServiceUrl="/automation-technology"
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
                <CoreFeatures />
                <SmartFeaturesSection />
                <PhilosophySection />
                <CTASection />
            </ServiceLayout>
        </>
    );
};

export default AutomationSmartSystems;
