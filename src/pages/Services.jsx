import PageHeader from '../components/PageHeader';
import ServicesOne from '../components/ServicesOne';
import ProcessOne from '../components/ProcessOne';
import TestimonialsSection from '../components/Home/sections/TestimonialsSection';
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import SEO from '../components/SEO';

const Services = () => {
    return (
        <>
            <SEO title="Our Services" />
            <PageHeader title="Our Services" />
            <ServicesOne />
            <ProcessOne />
            <TestimonialsSection />
            <NewsletterSection />
        </>
    );
};

export default Services;
