import React from 'react';
import PageHeader from '../components/PageHeader';
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import SEO from '../components/SEO';
import TeamTwo from '../components/TeamTwo';

const Team = () => {
    return (
        <>
            <SEO title="Our Team" />
            <PageHeader title="Our Team" />
            <TeamTwo />
            <NewsletterSection />
        </>
    );
};

export default Team;
