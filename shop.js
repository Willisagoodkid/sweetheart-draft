/* The only file that talks to the shop's back office.
   This draft answers from data.js and sends nothing. For the live site, replace the body of each
   function with the Wix call named beside it. Keep the names and the answers the same and
   no page, layout or animation has to change. Never put a Wix API key in this file.

   Wix steps (visitor token first, made from the public client ID):
   load         GET  restaurants/menus/v1/menus, /sections, /items. Match each dish to its photo, colour and line in data.js
   pickupSlots  GET  restaurants-operations/v1/operations/{id}/available-time-slots-per-date
   tableSlots   POST table-reservations/reservations/v1/time-slots
   book         POST .../reservations/hold, then .../reservations/{id}/reserve
   enquire      Wix Forms, create submission
   quote        ecom/v2/carts/current/estimate. The box offer is an automatic "buy X get Y" discount in the dashboard
   checkout     set-delivery-method with the chosen time, then get the checkout address and return it as { url } */
const Shop = (() => {
  const wait = v => Promise.resolve(v);
  const closed = day => !day || new Date(day + "T12:00:00Z").getUTCDay() == 6;
  const times = (from, to, step) => {
    const out = [];
    for (let m = from; m <= to; m += step) {
      const h = Math.floor(m / 60);
      out.push(`${(h + 11) % 12 + 1}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`);
    }
    return out;
  };
  const round = v => Math.round(v * 100) / 100;

  /* Buy five, get one free: every sixth doughnut in the offer is taken off. */
  const inOffer = d => d.price == 6.5;

  return {
    load: () => wait({ doughnuts: DATA, menu: MENU }),
    inOffer,

    pickupSlots: day => wait(closed(day) ? [] : times(450, 870, 30)),
    tableSlots: (day, people) => wait(closed(day) ? [] : times(480, 840, 15)),

    book: details => wait({ message: "Your table request is ready to send. This is a draft, so nothing was sent." }),
    enquire: details => wait({ message: "Your catering enquiry is ready to send. This is a draft, so nothing was sent." }),

    /* bag: [{ id, name, price, q }] */
    quote(bag, code) {
      const subtotal = round(bag.reduce((a, b) => a + b.price * b.q, 0)), discounts = [];
      const six = bag.filter(b => b.offer).reduce((a, b) => a + b.q, 0), free = Math.floor(six / 6);
      if (free) discounts.push({ label: free > 1 ? `Buy five, get one free × ${free}` : "Buy five, get one free", amount: round(free * 6.5) });
      const codeOk = String(code || "").trim().toUpperCase() == "HELLO10";
      const left = subtotal - discounts.reduce((a, d) => a + d.amount, 0);
      if (codeOk) discounts.push({ label: "HELLO10, 10% off", amount: round(left * .1) });
      return wait({ subtotal, discounts, codeOk, total: round(subtotal - discounts.reduce((a, d) => a + d.amount, 0)) });
    },

    /* Live site: return { url } and the page moves to the Wix payment page. */
    checkout: ({ bag, day, time, note, code }) => wait({
      message: `This is a draft, so no order was placed. On the live site the payment page opens here, for pick up on ${new Date(day + "T12:00:00Z").toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} at ${time}.`
    })
  };
})();
