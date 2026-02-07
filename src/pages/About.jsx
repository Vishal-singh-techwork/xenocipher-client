import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import AboutFour from '../components/AboutFour';
import WhyChooseThree from '../components/WhyChooseThree';
import CounterSection from '../components/Home/sections/CounterSection';
import TeamTwo from '../components/TeamTwo';
import ProcessOne from '../components/ProcessOne';
import TestimonialsSection from '../components/Home/sections/TestimonialsSection';
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import { reinitializeCarousels, initializeOdometer, initializeTabs, cleanupTheme } from '../utils/themeHelpers';

const About = () => {
  useEffect(() => {
    reinitializeCarousels();
    initializeOdometer();
    initializeTabs();

    // Trigger WOW.js initializations if available globally
    if (window.WOW) {
      new window.WOW().init();
    }

    return () => {
      cleanupTheme();
    };
  }, []);

  return (
    <>
      <SEO
        title="About Us || Xenocipher - AI-Embedded IoT Security Systems"
        description="Learn more about Xenocipher, our mission, values, and the expert team behind our AI-embedded IoT security systems."
      />
      <PageHeader title="About Us" />
      <AboutFour />
      <WhyChooseThree />
      <CounterSection />
      <TeamTwo />
      <ProcessOne />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
};

export default About;
