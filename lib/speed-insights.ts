'use client'

import { injectSpeedInsights } from '@vercel/speed-insights'

/**
 * Initialize Vercel Speed Insights
 * This function should be called on the client side to enable
 * performance monitoring in your Next.js application.
 */
export function initSpeedInsights() {
  if (typeof window !== 'undefined') {
    injectSpeedInsights()
  }
}
