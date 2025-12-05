/**
 * Main application entry point
 * Initializes Vercel Web Analytics, Speed Insights, and application functionality
 */

// Import and initialize Vercel Web Analytics
// The inject() function must run on the client side
import { inject } from '@vercel/analytics';

// Import and initialize Vercel Speed Insights
// The injectSpeedInsights() function must run on the client side to monitor performance metrics
import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Vercel Web Analytics
// This will add the tracking script to collect page views and web vitals
inject();

// Initialize Vercel Speed Insights
// This will add performance monitoring to track Web Vitals (LCP, FID, CLS, etc.)
injectSpeedInsights();

// Application code
console.log('QunatXex.net application initialized');

// Add interactivity to CTA button
document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            alert('Welcome to QunatXex.net! Registration coming soon.');
        });
    }
    
    // Simple navigation smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
