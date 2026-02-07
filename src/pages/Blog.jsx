import React from 'react';
import PageHeader from '../components/PageHeader';
import BlogOne from '../components/BlogOne';
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import SEO from '../components/SEO';

const Blog = () => {
    return (
        <>
            <SEO title="Our Blog | Xenocipher" />
            <PageHeader title="Our Blog" />
            <BlogOne />
            <NewsletterSection />
        </>
    );
};

export default Blog;
