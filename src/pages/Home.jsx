import React from 'react';
import SEO from '../components/SEO';
import useHomeTheme from '../components/Home/hooks/useHomeTheme';
import { structuredData } from '../components/Home/data/seoSchemas';

// Import all section components
import HeroSection from '../components/Home/sections/HeroSection';
import AboutSection from '../components/Home/sections/AboutSection';
import CounterSection from '../components/Home/sections/CounterSection';
import ServicesSection from '../components/Home/sections/ServicesSection';
import WhyChooseSection from '../components/Home/sections/WhyChooseSection';
import SlidingTextSection from '../components/Home/sections/SlidingTextSection';
import PortfolioSection from '../components/Home/sections/PortfolioSection';
import ContactSection from '../components/Home/sections/ContactSection';
import EventsSection from '../components/Home/sections/EventsSection';
import TestimonialsSection from '../components/Home/sections/TestimonialsSection';
import BlogSection from '../components/Home/sections/BlogSection';
import NewsletterSection from '../components/Home/sections/NewsletterSection';

/**
 * Home Component - Main landing page
 * Acts as a container that manages state, layout, and theme initialization
 * while delegating UI rendering to individual section components
 */
const Home = () => {
    // Initialize theme components
    useHomeTheme();

    return (
        <main>
            <SEO
                title="Xenocipher | AI-Powered Automation & Industrial IoT Solutions"
                description="Transform your business with Xenocipher's cutting-edge AI automation, Industrial IoT (IIoT), embedded systems, and cybersecurity solutions. Expert technology services for modern enterprises."
                keywords="AI automation, Industrial IoT, IIoT solutions, embedded systems, cybersecurity, software development, machine learning, data analytics, smart systems, industrial automation"
                canonicalUrl="http://localhost:5173/"
                ogImage="/assets/images/backgrounds/slider-2-1.jpg"
                structuredData={structuredData}
            />

            {/* Main Slider Start */}
            <HeroSection />
            {/* Main Slider End */}

            {/* About Two Start */}
            <AboutSection />
            {/* About Two End */}

            {/* Counter Two Start */}
            <CounterSection />
            {/* Counter Two End */}

            {/* Services Two Start */}
            <ServicesSection />
            {/* Services Two End */}

            {/* Why Choose One Start */}
            <WhyChooseSection />
            {/* Why Choose One End */}

            {/* Sliding Text Three Start */}
            <SlidingTextSection />
            {/* Sliding Text Three End */}

            {/* Portfolio Two Start */}
            <PortfolioSection />
            {/* Portfolio Two End */}

            {/* Contact Two Start */}
            <ContactSection />
            {/* Contact Two End */}

            {/* Event One Start */}
            <EventsSection />
            {/* Event One End */}

            {/* Testimonial Two Start */}
            <TestimonialsSection />
            {/* Testimonial Two End */}

            {/* Blog Two Start */}
            <BlogSection />
            {/* Blog Two End */}

            {/* Newsletter Two Start */}
            <NewsletterSection />
            {/* Newsletter Two End */}
        </main>
    );
};

export default Home;