"""Plain Python example — fin-integrity
    pip install -r requirements.txt
    FIN_INTEGRITY_KEY=fi_sk_... python quickstart.py
"""
import os

from fin_integrity import init

fi = init(api_key=os.environ.get("FIN_INTEGRITY_KEY"), environment="development")

reference = "order_10432"

# processor side — what actually moved (e.g. from a Stripe webhook)
fi.processor.record(
    type="payment",
    source="stripe",
    reference=reference,
    external_id="ch_123",
    amount_minor=4999,
    currency="usd",
    status="succeeded",
)

# ledger side — your books, same reference ties them together
fi.ledger.record(
    type="payment",
    reference=reference,
    external_id="journal_5001",
    amount_minor=4999,
    currency="usd",
)

fi.flush()  # short-lived script: send before exit
print("captured payment + ledger for", reference)
