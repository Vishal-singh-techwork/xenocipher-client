import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
    title = 'Xenocipher | Technology & IT Solutions',
    description = 'Xenocipher is a technology-driven company specializing in AI-powered automation, Industrial IoT (IIoT), embedded systems, and cybersecurity solutions.',
    keywords = 'IT solutions, AI automation, Industrial IoT, IIoT, embedded systems, cybersecurity, software development, cloud solutions, data analytics, machine learning',
    author = 'Xenocipher',
    canonicalUrl,
    ogType = 'website',
    ogImage = '/assets/logo/xenocipher-logo.png',
    twitterCard = 'summary_large_image',
    structuredData,
    noindex = false,
    nofollow = false
}) => {
    const siteUrl = 'http://localhost:5173'; // Updated for local testing
    const fullCanonicalUrl = canonicalUrl || `${siteUrl}${window.location.pathname}`;
    const fullOgImage = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

    const robotsContent = `${noindex ? 'noindex' : 'index'},${nofollow ? 'nofollow' : 'follow'}`;

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title}</title>
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="author" content={author} />
            <meta name="robots" content={robotsContent} />
            <meta name="googlebot" content={robotsContent} />

            {/* Canonical URL */}
            <link rel="canonical" href={fullCanonicalUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={ogType} />
            <meta property="og:url" content={fullCanonicalUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={fullOgImage} />
            <meta property="og:site_name" content="Xenocipher" />
            <meta property="og:locale" content="en_US" />

            {/* Twitter */}
            <meta name="twitter:card" content={twitterCard} />
            <meta name="twitter:url" content={fullCanonicalUrl} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={fullOgImage} />
            <meta name="twitter:creator" content="@xenocipher" />
            <meta name="twitter:site" content="@xenocipher" />

            {/* Additional SEO Tags */}
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
            <meta name="language" content="English" />
            <meta name="revisit-after" content="7 days" />
            <meta name="distribution" content="global" />
            <meta name="rating" content="general" />

            {/* Structured Data (JSON-LD) */}
            {structuredData && (
                <script type="application/ld+json">
                    {JSON.stringify(structuredData)}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
