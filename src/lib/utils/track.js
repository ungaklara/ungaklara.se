import { browser } from '$app/environment'

/**
 * Push a GA4 ecommerce event to the GTM dataLayer.
 * In GTM: Custom Event trigger on the event name + GA4 Event tag
 * with "Send Ecommerce data" (Data source: Data Layer) enabled.
 */
export function track(event, props) {
  if (!browser) return
  try {
    const w = /** @type {any} */ (window)
    w.dataLayer = w.dataLayer || []
    // Clear previous ecommerce object so values don't leak between events
    w.dataLayer.push({ ecommerce: null })
    w.dataLayer.push({ event, ecommerce: props })
  } catch (err) {
    console.error(err)
  }
}
