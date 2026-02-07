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

import IntroSection from '../components/Services/IndustrialTechnology/IntroSection';
import CoreFeatures from '../components/Services/IndustrialTechnology/CoreFeatures';
import AIInsightsSection from '../components/Services/IndustrialTechnology/AIInsightsSection';
import CTASection from '../components/Services/IndustrialTechnology/CTASection';
import NewsletterSection from '../components/Services/IndustrialTechnology/NewsletterSection';
import PortfolioSection from '../components/PortfolioSection';
import FAQ from '../components/FAQ';

const IndustrialTechnology = () => {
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
      question: "How can IIoT improve my production efficiency?",
      answer: "IIoT enables real-time monitoring of equipment, allowing for predictive maintenance, reduced downtime, and optimized energy usage, all of which contribute to higher efficiency."
    },
    {
      question: "Is your IoT solution secure?",
      answer: "Yes, security is paramount. We implement end-to-end encryption, secure boot, and regular security audits to protect your industrial network and data."
    },
    {
      question: "Can you integrate with existing PLCs and SCADA systems?",
      answer: "Yes, our solutions are designed to be interoperable. We can integrate with legacy PLCs, SCADA, and ERP systems to provide a unified view of your operations."
    },
    {
      question: "How do you ensure data security and compliance?",
      answer: "We offer a wide range of IT consulting services, including software development, cloud computing solutions, cybersecurity, IT infrastructure management, and digital transformation strategies tailored to your business needs."
    }
  ];

  return (
    <>
      <SEO
        title="Industrial & AI-Driven IoT Solutions | Xenocipher"
        description="Transform your industrial operations with our AI-driven IoT solutions. Real-time monitoring, predictive maintenance, and smart automation."
        keywords="IIoT, industrial IoT, predictive maintenance, smart factory, industry 4.0, industrial automation"
        canonicalUrl="http://localhost:5173/industrial-technology"
      />
      <ServiceLayout
        title="Industrial & AI-Driven IoT"
        description="Empowering the industrial world with intelligence. Our IIoT solutions bridge the gap between physical assets and digital insights."
        activeServiceUrl="/industrial-technology"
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
        <AIInsightsSection />
        <CTASection />
      </ServiceLayout>
    </>
  );
};

export default IndustrialTechnology;
