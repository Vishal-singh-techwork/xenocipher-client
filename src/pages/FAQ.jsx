import React from 'react';
import PageHeader from '../components/PageHeader';
import FAQSection from '../components/FAQ'; // Importing the FAQ component as FAQSection to avoid naming conflict
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import SEO from '../components/SEO';

const faqData = [
    {
        question: "What services does Xenocipher offer?",
        answer1: "Xenocipher specializes in a wide range of IT solutions including Software Development, AI & Machine Learning, Industrial IoT, Embedded Engineering, and Cybersecurity.",
        answer2: "We provide end-to-end services from consulting and strategy to implementation and support, tailored to meet the unique needs of your business."
    },
    {
        question: "How can I request a quote for my project?",
        answer1: "You can request a quote by visiting our Contact Us page and filling out the inquiry form. Alternatively, you can email us directly or call our support line.",
        answer2: "Our team will review your requirements and get back to you with a detailed proposal and estimated timeline."
    },
    {
        question: "Do you offer post-implementation support?",
        answer1: "Yes, we offer comprehensive post-implementation support and maintenance services to ensure your solutions run smoothly and efficiently.",
        answer2: "We have various support packages available, ranging from standard maintenance to 24/7 dedicated support."
    },
    {
        question: "Which industries do you serve?",
        answer1: "We serve a diverse range of industries including Manufacturing, Healthcare, E-Commerce, Smart Cities, Robotics, Education, and Construction.",
        answer2: "Our expertise allows us to deliver industry-specific solutions that drive innovation and growth."
    },
    {
        question: "Can you help with digital transformation?",
        answer1: "Absolutely! Digital transformation is one of our core competencies. We help businesses modernize their legacy systems and adopt new technologies.",
        answer2: "Our goal is to help you stay ahead of the curve and achieve operational excellence through digital innovation."
    }
];

const FAQ = () => {
    return (
        <>
            <SEO title="Frequently Asked Questions | Xenocipher" />
            <PageHeader title="FAQ" />
            <FAQSection
                faqs={faqData}
                title="Creating a positive"
                titleAccent="work atmosphere"
                tagline="Have Any Questions?"
            />
            <NewsletterSection />
        </>
    );
};

export default FAQ;
