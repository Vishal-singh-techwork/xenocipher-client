import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { registerSW } from 'virtual:pwa-register';

// PWA Registration for Mobile Only
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;

if (isMobile) {
  registerSW({ immediate: true });
}

// External CSS
import "./styles/bootstrap.min.css";
import "./styles/animate.min.css";
import "./styles/custom-animate.css";
import "./styles/swiper.min.css";
import "./styles/font-awesome-all.css";
import "./styles/jarallax.css";
import "./styles/jquery.magnific-popup.css";
import "./styles/odometer.min.css";
import "./styles/flaticon.css";
import "./styles/owl.carousel.min.css";
import "./styles/owl.theme.default.min.css";
import "./styles/nice-select.css";
import "./styles/jquery-ui.css";
import "./styles/aos.css";
import "./styles/twentytwenty.css";

// Module CSS
import "./styles/module-css/banner.css";
import "./styles/module-css/slider.css";
import "./styles/module-css/footer.css";
import "./styles/module-css/services.css";
import "./styles/module-css/sliding-text.css";
import "./styles/module-css/about.css";
import "./styles/module-css/counter.css";
import "./styles/module-css/portfolio.css";
import "./styles/module-css/process.css";
import "./styles/module-css/contact.css";
import "./styles/module-css/testimonial.css";
import "./styles/module-css/brand.css";
import "./styles/module-css/newsletter.css";
import "./styles/module-css/team.css";
import "./styles/module-css/pricing.css";
import "./styles/module-css/event.css";
import "./styles/module-css/blog.css";
import "./styles/module-css/why-choose.css";
import "./styles/module-css/page-header.css";
import "./styles/module-css/error.css";
import "./styles/module-css/shop.css";
import "./styles/module-css/skill.css";
import "./styles/module-css/cta.css";
import "./styles/module-css/feature.css";
import "./styles/module-css/faq.css";
import "./styles/module-css/gallery.css";
import "./styles/module-css/google-map.css";
import "./styles/module-css/coming-soon.css";

// Template styles
import "./styles/style.css";
import "./styles/responsive.css";
import "./styles/mobile_responsive.css";

// Global React CSS
import "./index.css";
import "./App.css";

// External JS are loaded in index.html to avoid conflicts with Vite bundling
// and ensure global availability for legacy scripts.


ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
);
