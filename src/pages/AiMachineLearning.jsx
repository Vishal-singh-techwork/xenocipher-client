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

import IntroSection from '../components/Services/AiMachineLearning/IntroSection';
import CoreFeatures from '../components/Services/AiMachineLearning/CoreFeatures';
import EthicsSection from '../components/Services/AiMachineLearning/EthicsSection';
import CTASection from '../components/Services/AiMachineLearning/CTASection';
import TestimonialSection from '../components/Services/AiMachineLearning/TestimonialSection';
import NewsletterSection from '../components/Services/AiMachineLearning/NewsletterSection';
import PortfolioSection from '../components/PortfolioSection';
import FAQ from '../components/FAQ';

const AiMachineLearning = () => {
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
      question: "How can AI help my business?",
      answer: "AI can automate repetitive tasks, provide deep insights through data analysis, and enhance customer experience through personalization and intelligent assistants."
    },
    {
      question: "What industries can benefit from Machine Learning?",
      answer: "Manufacturing, healthcare, finance, retail, and logistics are among the industries seeing significant gains from ML-driven optimization and prediction."
    },
    {
      question: "Is AI integration complex?",
      answer: "Our team focuses on seamless integration using modular AI components that work with your existing systems and data infrastructure."
    }
  ];

  return (
    <>
      <SEO
        title="AI & Machine Learning Services | Xenocipher"
        description="Unlock the potential of AI. Machine learning models, natural language processing, and computer vision solutions customized for your needs."
        keywords="artificial intelligence, AI, machine learning, ML, NLP, computer vision"
        canonicalUrl="http://localhost:5173/ai-and-machine-learning"
      />
      <ServiceLayout
        title="AI & Machine Learning"
        description="Intelligence redefined. We build custom AI and Machine Learning models that transform data into actionable intelligence and automated growth."
        activeServiceUrl="/ai-and-ml-technology"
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
        <EthicsSection />
        <CTASection />
        <TestimonialSection />
      </ServiceLayout>
    </>
  );
};

export default AiMachineLearning;
