// SEO Structured Data for Home Page

// Organization Schema
export const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Xenocipher",
    "url": "http://localhost:5173",
    "logo": "http://localhost:5173/assets/logo/xenocipher-logo.png",
    "description": "Technology-driven company specializing in AI-powered automation, Industrial IoT, embedded systems, and cybersecurity solutions",
    "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN"
    },
    "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "Customer Service",
        "email": "info@xenocipher.com"
    },
    "sameAs": [
        "https://www.facebook.com/xenocipher",
        "https://twitter.com/xenocipher",
        "https://www.linkedin.com/company/xenocipher"
    ]
};

// Services Schema
export const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "IT Solutions & Technology Services",
    "provider": {
        "@type": "Organization",
        "name": "Xenocipher"
    },
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Services",
        "itemListElement": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Software Development"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "AI & Machine Learning"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Industrial IoT Solutions"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Cybersecurity"
                }
            }
        ]
    }
};

// Combined Structured Data
export const structuredData = {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, servicesSchema]
};
