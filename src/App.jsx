/**
 * Main Application Component
 * 
 * This is the root component that sets up routing and layout for the entire application.
 * All routes are organized by category for better maintainability.
 * 
 * @component
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';

// ============================================================================
// CORE PAGES
// ============================================================================
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Team from './pages/Team';

// ============================================================================
// SERVICE PAGES - Technology Solutions
// ============================================================================
import SoftwareDevelopment from './pages/SoftwareDevelopment';
import IndustrialTechnology from './pages/IndustrialTechnology';
import EmbeddedEngineering from './pages/EmbeddedEngineering';
import AutomationSmartSystems from './pages/AutomationSmartSystems';
import AiMachineLearning from './pages/AiMachineLearning';
import DataScienceAnalytics from './pages/DataScienceAnalytics';
import DigitalMarketing from './pages/DigitalMarketing';

// ============================================================================
// INDUSTRY SOLUTION PAGES
// ============================================================================
import Manufacturing from './pages/Manufacturing';
import Healthcare from './pages/Healthcare';
import SmartCities from './pages/SmartCities';
import ECommerce from './pages/ECommerce';
import RoboticsAutomation from './pages/RoboticsAutomation';
import EducationELearning from './pages/EducationELearning';
import ConstructionEquipments from './pages/ConstructionEquipments';
import SecuritySurveillance from './pages/SecuritySurveillance';

// ============================================================================
// E-COMMERCE PAGES
// ============================================================================
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';

// ============================================================================
// BLOG PAGES
// ============================================================================
import Blog from './pages/Blog';

// ============================================================================
// UTILITY PAGES
// ============================================================================
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import FAQ from './pages/FAQ';
import TermsConditions from './pages/TermsConditions';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ComingSoon from './pages/ComingSoon';

/**
 * App Component
 * 
 * Sets up the application with:
 * - HelmetProvider for SEO meta tag management
 * - Router for client-side navigation
 * - Layout wrapper for consistent header/footer
 * - Organized route definitions by category
 * 
 * @returns {JSX.Element} The main application component
 */
const App = () => {
  return (
    <HelmetProvider>
      <Router>
        <Layout>
          <Routes>
            {/* ============================================ */}
            {/* CORE ROUTES */}
            {/* ============================================ */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/team" element={<Team />} />

            {/* ============================================ */}
            {/* SERVICE ROUTES - Technology Solutions */}
            {/* ============================================ */}
            <Route path="/software-development" element={<SoftwareDevelopment />} />
            <Route path="/industrial-technology" element={<IndustrialTechnology />} />
            <Route path="/embedded-engineering" element={<EmbeddedEngineering />} />
            <Route path="/automation-technology" element={<AutomationSmartSystems />} />
            <Route path="/ai-and-ml-technology" element={<AiMachineLearning />} />
            <Route path="/data-science-and-analytics" element={<DataScienceAnalytics />} />
            <Route path="/digital-marketing" element={<DigitalMarketing />} />

            {/* ============================================ */}
            {/* INDUSTRY SOLUTION ROUTES */}
            {/* ============================================ */}
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/healthcare" element={<Healthcare />} />
            <Route path="/e-commerce" element={<ECommerce />} />
            <Route path="/smart-cities" element={<SmartCities />} />
            <Route path="/robotics-and-automation" element={<RoboticsAutomation />} />
            <Route path="/education-and-e-learning" element={<EducationELearning />} />
            <Route path="/security-and-surveillance" element={<SecuritySurveillance />} />
            <Route path="/construction-equipments" element={<ConstructionEquipments />} />

            {/* ============================================ */}
            {/* E-COMMERCE ROUTES */}
            {/* ============================================ */}
            <Route path="/products" element={<Products />} />
            <Route path="/product-details/:id?" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />

            {/* ============================================ */}
            {/* BLOG ROUTES */}
            {/* ============================================ */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog-carousel" element={<ComingSoon />} />
            <Route path="/blog-list" element={<ComingSoon />} />
            <Route path="/blog-list-2" element={<ComingSoon />} />
            <Route path="/blog-details" element={<ComingSoon />} />

            {/* ============================================ */}
            {/* UTILITY ROUTES */}
            {/* ============================================ */}
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio-details" element={<ComingSoon />} />
            <Route path="/services" element={<Services />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />
            <Route path="/login" element={<Login />} />
            <Route path="/sign-up" element={<SignUp />} />

            {/* ============================================ */}
            {/* FALLBACK ROUTE - Redirects to Home */}
            {/* ============================================ */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </Router>
    </HelmetProvider>
  );
};

export default App;
