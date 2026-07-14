"""FastAPI example — fin-integrity-fastapi
    pip install -r requirements.txt
    FIN_INTEGRITY_KEY=... STRIPE_WEBHOOK_SECRET=... uvicorn main:app
"""
import os

from fastapi import FastAPI
from pydantic import BaseModel

from fin_integrity_fastapi import (
    create_stripe_webhook_router,
    finintegrity_lifespan,
    get_client,
)

app = FastAPI(
    lifespan=finintegrity_lifespan(
        api_key=os.environ.get("FIN_INTEGRITY_KEY"),
        environment="production",
    ),
)

# Records Stripe payments/refunds on the processor side at POST /webhooks/stripe
app.include_router(
    create_stripe_webhook_router(secret=os.environ.get("STRIPE_WEBHOOK_SECRET", "")),
)


class Checkout(BaseModel):
    reference: str
    amount_minor: int
    currency: str


@app.post("/checkout")
def checkout(body: Checkout):
    # ... your payment + ledger logic ...
    get_client().ledger.record(
        type="payment",
        reference=body.reference,
        external_id=f"journal_{body.reference}",
        amount_minor=body.amount_minor,
        currency=body.currency,
    )
    return {"ok": True}
