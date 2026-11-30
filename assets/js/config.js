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
  productOption: 'CutCore, Appetite Control, and L-Carnitine 3000 (orange & strawberry)',

  // Default display values. The live choice is `products` below; main.js overwrites these on select.
  unitPrice: 3500,
  mrp: 4000,
  maxQty: 10,

  /*
   * One Razorpay Payment Page per product. The page collects name, email, phone and the
   * delivery address (all required) and has its own quantity selector. The unit price is
   * fixed on Razorpay, so it must match `price` here. Leave payUrl empty until a page exists.
   */
  products: [
    {
      id: 'kit',
      name: 'Fat loss kit — 30-day program',
      option: 'CutCore, Appetite Control, and L-Carnitine 3000 (orange & strawberry)',
      price: 3500,
      mrp: 4000,
      image: 'assets/img/new-product-img/5.jpeg',
      payUrl: 'https://rzp.io/rzp/lanSCk5'
    },
    {
      id: 'combo',
      name: 'CutCore + Appetite Control',
      option: 'Combo — CutCore metabolic capsules and Appetite Control satiety capsules',
      price: 2800,
      mrp: 0,
      image: 'assets/img/new-product-img/4.jpeg',
      payUrl: 'https://rzp.io/rzp/ASoJrTt9'
    },
    {
      id: 'cutcore',
      name: 'CutCore',
      option: 'CutCore metabolic capsules — 30 veg capsules',
      price: 1500,
      mrp: 0,
      image: 'assets/img/new-product-img/3.jpeg',
      payUrl: 'https://rzp.io/rzp/C5iRFOg'
    },
    {
      id: 'appetite',
      name: 'Appetite Control',
      option: 'Appetite Control satiety capsules — 30 veg capsules',
      price: 1300,
      mrp: 0,
      image: 'assets/img/new-product-img/2.jpeg',
      payUrl: 'https://rzp.io/rzp/E8XRf4MU'
    },
    {
      id: 'carnitine',
      name: 'L-Carnitine 3000',
      option: 'L-Carnitine 3000 effervescent tablets — orange and strawberry, 15 + 15',
      price: 1200,
      mrp: 0,
      image: 'assets/img/new-product-img/1.jpeg',
      payUrl: 'https://rzp.io/rzp/9SKMmLc'
    }
  ],

  razorpayPaymentLinks: {},
  razorpayPaymentPage: '',

  /*
   * PAYMENTS — API mode (optional). Only if you host optional-backend/ somewhere (Render, Railway, ...).
   * GitHub Pages cannot run it. When set, the page shows the full delivery form and uses
   * server-created Razorpay orders with signature verification.
   */
  apiBase: '',
};
