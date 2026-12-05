// NestJS example — @useangela/nestjs
import { Module } from "@nestjs/common";
import { AngelaModule } from "@useangela/nestjs";
import { CheckoutController } from "./checkout.controller";

@Module({
  imports: [
    // Global module — inject AngelaClient anywhere without re-importing.
    AngelaModule.forRoot({
      apiKey: process.env.ANGELA_KEY,
      environment: "production",
    }),
  ],
  controllers: [CheckoutController],
})
export class AppModule {}
