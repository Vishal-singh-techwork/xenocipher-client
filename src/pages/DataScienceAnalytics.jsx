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

import IntroSection from '../components/Services/DataScienceAnalytics/IntroSection';
import CoreFeatures from '../components/Services/DataScienceAnalytics/CoreFeatures';
import VisualizationSection from '../components/Services/DataScienceAnalytics/VisualizationSection';
import CTASection from '../components/Services/DataScienceAnalytics/CTASection';
import TestimonialSection from '../components/Services/DataScienceAnalytics/TestimonialSection';
import NewsletterSection from '../components/Services/DataScienceAnalytics/NewsletterSection';
import PortfolioSection from '../components/PortfolioSection';
import FAQ from '../components/FAQ';

const DataScienceAnalytics = () => {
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
      question: "How do you handle data privacy?",
      answer: "We adhere to strict data security protocols and compliance standards (GDPR, HIPAA, etc.) to ensure your proprietary information remains protected."
    },
    {
      question: "Can you work with our existing data stack?",
      answer: "Yes, our analytics engines are designed to integrate with major data warehouses and platforms including Snowflake, Databricks, and traditional SQL/NoSQL systems."
    },
    {
      question: "What kind of insights can we expect?",
      answer: "You'll receive actionable intelligence ranging from operational efficiency metrics to predictive customer behavior and trend forecasting."
    }
  ];

  return (
    <>
      <SEO
        title="Data Science & Analytics Services | Xenocipher"
        description="Harness the power of your data. Advanced analytics, predictive modeling, and data visualization services for business intelligence."
        keywords="data science, analytics, predictive modeling, data visualization"
        canonicalUrl="http://localhost:5173/data-science-and-analytics"
      />
      <ServiceLayout
        title="Data Science & Analytics"
        description="Turn data into your greatest asset. We provide end-to-end data science solutions that empower data-driven decision making and strategic foresight."
        activeServiceUrl="/data-science-and-analytics"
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
        <VisualizationSection />
        <CTASection />
        <TestimonialSection />
      </ServiceLayout>
    </>
  );
};

export default DataScienceAnalytics;
