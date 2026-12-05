import { Body, Controller, Post } from "@nestjs/common";
import { AngelaClient } from "@useangela/node";

@Controller("checkout")
export class CheckoutController {
  // The client is provided globally by AngelaModule.forRoot().
  constructor(private readonly fi: AngelaClient) {}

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
