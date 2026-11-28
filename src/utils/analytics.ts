declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    posthog?: {
      capture: (eventName: string, properties?: Record<string, unknown>) => void;
      identify: (distinctId: string, userProperties?: Record<string, unknown>) => void;
      reset: () => void;
    };
  }
}

export type EventParams = Record<string, string | number | boolean | undefined>;

/**
 * Dispatch custom events to both Google Analytics (gtag.js) and PostHog
 */
export function trackEvent(eventName: string, params: EventParams = {}): void {
  // 1. Google Analytics / GTM
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  // 2. PostHog
  if (typeof window !== 'undefined' && window.posthog && typeof window.posthog.capture === 'function') {
    window.posthog.capture(eventName, params);
  }

  // 3. Development logger
  if (import.meta.env.DEV) {
    console.log(`[Analytics Event] ${eventName}`, params);
  }
}

/**
 * Track user CTA click
 */
export function trackCta(ctaLabel: string, section?: string): void {
  trackEvent('cta_click', {
    cta_label: ctaLabel,
    section: section || 'unknown'
  });
}

/**
 * Track inquiry / lead form submission
 */
export function trackInquiry(practice: string, organization?: string, email?: string): void {
  // If email is present, optionally identify in PostHog
  if (email && typeof window !== 'undefined' && window.posthog && typeof window.posthog.identify === 'function') {
    window.posthog.identify(email, {
      email,
      organization: organization || undefined,
      interested_practice: practice
    });
  }

  trackEvent('generate_lead', {
    practice_category: practice,
    organization: organization || 'unspecified'
  });
}
