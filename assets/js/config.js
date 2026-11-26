/*
 * Public site configuration — this is a static site (GitHub Pages friendly).
 * Nothing secret goes in this file. NEVER paste a Razorpay *secret* key anywhere in the frontend.
 */
window.SITE_CONFIG = {
  // Business WhatsApp number in international format, digits only (country code + number).
  // Shown on the contact card, footer, and policy pages.
  whatsappNumber: '917082506088',

  // Order buttons rotate through these staff numbers. One number is active at a time.
  whatsappOrderNumbers: [
    '919817332354',
    '917206469733',
    '918683000878',
    '918683000374',
    '917404009733',
  ],
  whatsappRotateMinutes: 5,

  contactEmail: 'supremenutrition17@gmail.com',

  productName: 'Fat loss kit — 30-day program',
  productOption: 'Standard kit — CutCore, Appetite Control, L-Carnitine 3000 (orange & strawberry)',

  // Display values (the real amount is set on the Razorpay link/page or by the backend).
  unitPrice: 3499,
  mrp: 3999,
  maxQty: 10,

  /*
   * PAYMENTS — static mode (no server needed, works on GitHub Pages)
   * Create Payment Links / a Payment Page in Razorpay Dashboard (Payments -> Payment Links),
   * set the amount there, tick "collect customer details & address", then paste the URL(s) here.
   *   - Per quantity:  { 1: 'https://rzp.io/l/aaa', 2: 'https://rzp.io/l/bbb' }  (amount = qty × ₹3,499)
   *   - Or one Payment Page that has its own quantity selector: 'https://pages.razorpay.com/xxxx'
   * The amount is fixed on Razorpay's side, so it cannot be tampered with from the browser.
   */
  razorpayPaymentLinks: {},
  // Razorpay Webstore (Payment Page) — public URL, not a secret.
  razorpayPaymentPage: 'https://rzp.io/rzp/lanSCk5',

  /*
   * PAYMENTS — API mode (optional). Only if you host optional-backend/ somewhere (Render, Railway, ...).
   * GitHub Pages cannot run it. When set, the page shows the full delivery form and uses
   * server-created Razorpay orders with signature verification.
   */
  apiBase: '',
};
