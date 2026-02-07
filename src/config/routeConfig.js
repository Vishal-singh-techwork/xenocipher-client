/**
 * Route Configuration for Xenocipher.com
 * 
 * This file centralizes all route definitions for better maintainability.
 * Routes are organized by category for easier navigation and updates.
 */

// Core Pages
export const coreRoutes = [
    { path: '/', name: 'Home' },
    { path: '/about', name: 'About' },
    { path: '/contact', name: 'Contact' },
    { path: '/team', name: 'Team' },
];

// Service Routes - Technology Solutions
export const serviceRoutes = [
    { path: '/software-development', name: 'Software Development' },
    { path: '/industrial-technology', name: 'Industrial Technology' },
    { path: '/embedded-engineering', name: 'Embedded Engineering' },
    { path: '/automation-technology', name: 'Automation & Smart Systems' },
    { path: '/ai-and-ml-technology', name: 'AI & Machine Learning' },
    { path: '/data-science-and-analytics', name: 'Data Science & Analytics' },
    { path: '/digital-marketing', name: 'Digital Marketing' },
];

// Industry Solutions
export const industryRoutes = [
    { path: '/manufacturing', name: 'Manufacturing' },
    { path: '/healthcare', name: 'Healthcare' },
    { path: '/e-commerce', name: 'E-Commerce' },
    { path: '/smart-cities', name: 'Smart Cities' },
    { path: '/robotics-and-automation', name: 'Robotics & Automation' },
    { path: '/education-and-e-learning', name: 'Education & E-Learning' },
    { path: '/security-and-surveillance', name: 'Security & Surveillance' },
    { path: '/construction-equipments', name: 'Construction Equipments' },
];

// E-Commerce Routes
export const shopRoutes = [
    { path: '/products', name: 'Products' },
    { path: '/product-details/:id?', name: 'Product Details' },
    { path: '/cart', name: 'Shopping Cart' },
    { path: '/checkout', name: 'Checkout', comingSoon: true },
    { path: '/wishlist', name: 'Wishlist', comingSoon: true },
];

// Blog Routes
export const blogRoutes = [
    { path: '/blog', name: 'Blog' },
    { path: '/blog-carousel', name: 'Blog Carousel', comingSoon: true },
    { path: '/blog-list', name: 'Blog List', comingSoon: true },
    { path: '/blog-list-2', name: 'Blog List 2', comingSoon: true },
    { path: '/blog-details', name: 'Blog Details', comingSoon: true },
];

// Utility Routes
export const utilityRoutes = [
    { path: '/portfolio', name: 'Portfolio' },
    { path: '/portfolio-details', name: 'Portfolio Details', comingSoon: true },
    { path: '/services', name: 'Services' },
    { path: '/faq', name: 'FAQ' },
    { path: '/terms-conditions', name: 'Terms & Conditions' },
    { path: '/login', name: 'Login' },
    { path: '/sign-up', name: 'Sign Up' },
];

// All routes combined for easy iteration
export const allRoutes = [
    ...coreRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...shopRoutes,
    ...blogRoutes,
    ...utilityRoutes,
];
