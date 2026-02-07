import { useEffect } from 'react';
import {
    reinitializeCarousels,
    initializeOdometer,
    initializeTabs,
    initializeMarquee,
    initializeCurvedCircle,
    initializeCountdown,
    initializeMagnificPopup,
    cleanupTheme
} from '../../../utils/themeHelpers';

/**
 * Custom hook to handle theme initialization for the Home page
 * Initializes all theme components and handles cleanup on unmount
 */
const useHomeTheme = () => {
    useEffect(() => {
        // Initialize all theme components
        reinitializeCarousels();
        initializeOdometer();
        initializeTabs();
        initializeMarquee();
        initializeCurvedCircle();
        initializeCountdown();
        initializeMagnificPopup();

        // Trigger WOW.js initializations if available globally
        if (window.WOW) {
            new window.WOW().init();
        }

        // Cleanup on unmount
        return () => {
            cleanupTheme();
        };
    }, []);
};

export default useHomeTheme;
