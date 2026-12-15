/* ------------------------------------------------------------------------
   Deals & Coupon Codes — hand-curated, NOT auto-generated.

   Unlike auto-products.js / price-history.js (which only ever hold real,
   API-fetched data), there's no official "live coupon" API wired into this
   app, so this list only shows whatever real, currently-working codes you
   add here yourself. Howitlooks never invents, guesses, or estimates a
   discount code or percentage anywhere — add a code here ONLY once you've
   personally confirmed it still works at that store's checkout.

   Add an entry by copying this shape into the COUPONS array below:
     {
       store: 'Flipkart',        // store name shown on the card
       color: '#2a78d6',         // optional accent color (matches AFFILIATES below if omitted)
       code: 'SAVE500',          // the real, working coupon code
       desc: 'Flat ₹500 off on orders above ₹2,999',  // plain description of the real offer
       validTill: '2026-12-31',  // optional — omit if the offer has no stated end date
     },

   Remove an entry as soon as you notice the code has expired or stopped
   working — there's no automatic expiry check here.
   ------------------------------------------------------------------------ */
const COUPONS = [];
