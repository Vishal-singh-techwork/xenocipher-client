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

import IntroSection from '../components/Services/EmbeddedEngineering/IntroSection';
import CoreFeatures from '../components/Services/EmbeddedEngineering/CoreFeatures';
import HardwareSection from '../components/Services/EmbeddedEngineering/HardwareSection';
import CTASection from '../components/Services/EmbeddedEngineering/CTASection';
import NewsletterSection from '../components/Services/EmbeddedEngineering/NewsletterSection';
import PortfolioSection from '../components/PortfolioSection';
import FAQ from '../components/FAQ';

const EmbeddedEngineering = () => {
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
      question: "What microcontrollers do you specialize in?",
      answer: "We specialize in ARM Cortex-M series, ESP32, STM32, PIC, and AVR microcontrollers, as well as FPGA-based designs."
    },
    {
      question: "Do you provide firmware development?",
      answer: "Yes, we provide end-to-end firmware development including RTOS-based systems (FreeRTOS, Zephyr), bare-metal programming, and driver development."
    },
    {
      question: "Can you help with hardware prototyping?",
      answer: "Absolutely. We offer PCB design, prototyping, and testing services to bring your embedded hardware from concept to production."
    }
  ];

  return (
    <>
      <SEO
        title="Embedded Engineering Services | Xenocipher"
        description="Expert embedded systems engineering. Hardware design, firmware development, and IoT device engineering services."
        keywords="embedded systems, hardware design, firmware, IoT devices, microcontrollers"
        canonicalUrl="http://localhost:5173/embedded-engineering"
      />
      <ServiceLayout
        title="Embedded Engineering"
        description="Powering high-performance devices with precision engineering. We specialize in building reliable embedded systems for diverse industries."
        activeServiceUrl="/embedded-engineering"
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
        <HardwareSection />
        <CTASection />
      </ServiceLayout>
    </>
  );
};

export default EmbeddedEngineering;
