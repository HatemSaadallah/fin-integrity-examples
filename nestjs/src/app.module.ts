// NestJS example — @fin-integrity/nestjs
import { Module } from "@nestjs/common";
import { FinIntegrityModule } from "@fin-integrity/nestjs";
import { CheckoutController } from "./checkout.controller";

@Module({
  imports: [
    // Global module — inject FinIntegrityClient anywhere without re-importing.
    FinIntegrityModule.forRoot({
      apiKey: process.env.FIN_INTEGRITY_KEY,
      environment: "production",
    }),
  ],
  controllers: [CheckoutController],
})
export class AppModule {}
