import React from 'react';
import PageHeader from '../components/PageHeader';
import PortfolioSection from '../components/Home/sections/PortfolioSection';
import SEO from '../components/SEO';

const Portfolio = () => {
    return (
        <>
            <SEO title="Our Portfolio | Xenocipher" />
            <PageHeader title="Portfolio" />
            <PortfolioSection />
        </>
    );
};

export default Portfolio;
