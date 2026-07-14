// Plain Node.js example — @fin-integrity/node
//   npm install && FIN_INTEGRITY_KEY=fi_sk_... STRIPE_KEY=sk_... node index.js
import { init, instrumentStripe } from "@fin-integrity/node";
import Stripe from "stripe";

const fi = init({
  apiKey: process.env.FIN_INTEGRITY_KEY,
  environment: "development",
});

// Wrap your Stripe client — payments & refunds are captured automatically on
// the processor side, off the hot path. Your call sites don't change.
const stripe = instrumentStripe(new Stripe(process.env.STRIPE_KEY), fi);

async function main() {
  const reference = "order_10432";

  // 1) The money moves (captured automatically by instrumentStripe)
  const pi = await stripe.paymentIntents.create({
    amount: 4999,
    currency: "usd",
    confirm: true,
    payment_method: "pm_card_visa",
    metadata: { reference },
  });

  // 2) You post to your own ledger — record the ledger side with the SAME reference
  fi.ledger.record({
    type: "payment",
    reference,
    external_id: "journal_5001",
    amount: { minor: 4999, currency: "usd" },
  });

  // Short-lived script? flush before exit. Long-lived server flushes on its own.
  await fi.flush();
  console.log("captured payment + ledger for", reference, "(pi:", pi.id + ")");
}

main().catch((e) => console.error(e));
