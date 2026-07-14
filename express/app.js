// Express example — @fin-integrity/express
//   npm install && FIN_INTEGRITY_KEY=... STRIPE_WEBHOOK_SECRET=... node app.js
import express from "express";
import Stripe from "stripe";
import { init } from "@fin-integrity/node";
import { stripeWebhookHandler, flushOnResponse } from "@fin-integrity/express";

const fi = init({ apiKey: process.env.FIN_INTEGRITY_KEY });
const stripe = new Stripe(process.env.STRIPE_KEY);

const app = express();

// Stripe webhook needs the raw body for signature verification. The handler
// verifies the signature and records payment/refund events on the processor side.
app.post(
  "/webhooks/stripe",
  express.raw({ type: "application/json" }),
  stripeWebhookHandler(fi, {
    stripe,
    secret: process.env.STRIPE_WEBHOOK_SECRET,
  })
);

app.use(express.json());
// Drains queued events at the end of each request so nothing is lost.
app.use(flushOnResponse(fi));

// Your own ledger write — record the ledger side with the same reference.
app.post("/checkout", async (req, res) => {
  const { reference, amountMinor, currency } = req.body;
  // ... write to your database / ledger ...
  fi.ledger.record({
    type: "payment",
    reference,
    external_id: `journal_${reference}`,
    amount: { minor: amountMinor, currency },
  });
  res.json({ ok: true });
});

app.listen(3000, () => console.log("listening on :3000"));
