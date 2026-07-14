import { Body, Controller, Post } from "@nestjs/common";
import { FinIntegrityClient } from "@fin-integrity/node";

@Controller("checkout")
export class CheckoutController {
  // The client is provided globally by FinIntegrityModule.forRoot().
  constructor(private readonly fi: FinIntegrityClient) {}

  @Post()
  async create(@Body() body: { reference: string; amountMinor: number; currency: string }) {
    // ... your payment + ledger logic ...
    this.fi.ledger.record({
      type: "payment",
      reference: body.reference,
      external_id: `journal_${body.reference}`,
      amount: { minor: body.amountMinor, currency: body.currency },
    });
    return { ok: true };
  }
}
