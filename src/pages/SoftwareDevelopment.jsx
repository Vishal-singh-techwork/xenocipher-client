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

import IntroSection from '../components/Services/SoftwareDevelopment/IntroSection';
import CoreFeatures from '../components/Services/SoftwareDevelopment/CoreFeatures';
import PartnerSection from '../components/Services/SoftwareDevelopment/PartnerSection';
import CTASection from '../components/Services/SoftwareDevelopment/CTASection';
import ImageGallery from '../components/Services/SoftwareDevelopment/ImageGallery';
import NewsletterSection from '../components/Services/SoftwareDevelopment/NewsletterSection';
import PortfolioSection from '../components/PortfolioSection';
import FAQ from '../components/FAQ';

const SoftwareDevelopment = () => {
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
      question: "What technologies do you use for software development?",
      answer: "We specialize in modern stacks including React, Node.js, Python, Java, and cloud-native architectures (AWS/Azure/GCP)."
    },
    {
      question: "Do you offer custom enterprise solutions?",
      answer: "Yes, we build scalable enterprise software tailored specifically to your business workflows and security requirements."
    },
    {
      question: "How do you ensure software quality?",
      answer: "Our process includes automated testing, continuous integration, frequent code reviews, and rigorous security audits."
    }
  ];

  return (
    <>
      <SEO
        title="Software Development Services | Xenocipher"
        description="Custom software development and enterprise solutions. Building scalable, secure, and performant applications for your business."
        keywords="software development, web development, mobile app development, enterprise software"
        canonicalUrl="http://localhost:5173/software-development"
      />
      <ServiceLayout
        title="Software Development"
        description="Building the future with robust software solutions. We deliver scalable, high-quality applications that drive business growth."
        activeServiceUrl="/software-development"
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
        <PartnerSection />
        <CTASection />
        <ImageGallery />
      </ServiceLayout>
    </>
  );
};

export default SoftwareDevelopment;
