// Medusa v2 example — @useangela/medusa
// A subscriber that mirrors captured payments and refunds into angela.
import { init } from "@useangela/node";
import { captureMedusaPayment, captureMedusaRefund } from "@useangela/medusa";
import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework";

const fi = init({ apiKey: process.env.ANGELA_KEY });

export default async function paymentHandler({
  event,
  container,
}: SubscriberArgs<{ id: string }>) {
  const paymentService = container.resolve("payment");
  const payment = await paymentService.retrievePayment(event.data.id, {
    relations: ["payment_collection"],
  });

  const money = {
    orderId: payment.payment_collection?.id ?? payment.id, // reconciliation reference
    externalId: payment.id,
    amountMinor: Number(payment.amount),
    currency: payment.currency_code,
    status: "captured",
  };

  if (event.name === "payment.captured") captureMedusaPayment(fi, money);
  if (event.name === "refund.created") captureMedusaRefund(fi, money);

  await fi.flush();
}

export const config: SubscriberConfig = {
  event: ["payment.captured", "refund.created"],
};
