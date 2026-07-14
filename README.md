# fin-integrity examples

Runnable integration examples for [**fin-integrity**](https://github.com/HatemSaadallah/fin-integrity-python) — reconciliation-as-you-code. Capture your payment-processor events **and** your internal ledger entries from your backend, and fin·integrity continuously matches them, surfacing missing entries, duplicates, missing refunds, and amount/currency mismatches as incidents.

Every example follows the same two-sided pattern:

1. **Processor side** — what actually moved (Stripe payment/refund), captured automatically by the framework adapter.
2. **Ledger side** — your own books, recorded with the **same `reference`**.

fin·integrity matches the two by `reference` + `type`, then **compares** amount and currency — so a wrong amount surfaces as an incident instead of silently failing to match.

## Packages & examples

| Runtime | Package | Example |
|---|---|---|
| Node.js | [`@fin-integrity/node`](https://github.com/HatemSaadallah/fin-integrity-node) | [`node/`](./node) |
| Express | [`@fin-integrity/express`](https://github.com/HatemSaadallah/fin-integrity-express) | [`express/`](./express) |
| NestJS | [`@fin-integrity/nestjs`](https://github.com/HatemSaadallah/fin-integrity-nestjs) | [`nestjs/`](./nestjs) |
| Medusa | [`@fin-integrity/medusa`](https://github.com/HatemSaadallah/fin-integrity-medusa) | [`medusa/`](./medusa) |
| Python | [`fin-integrity`](https://github.com/HatemSaadallah/fin-integrity-python) | [`python/`](./python) |
| Django | [`fin-integrity-django`](https://github.com/HatemSaadallah/fin-integrity-django) | [`django/`](./django) |
| FastAPI | [`fin-integrity-fastapi`](https://github.com/HatemSaadallah/fin-integrity-fastapi) | [`fastapi/`](./fastapi) |

## Running

Node examples:

```bash
cd node && npm install && FIN_INTEGRITY_KEY=fi_sk_... node index.js
```

Python examples:

```bash
cd python && pip install -r requirements.txt && FIN_INTEGRITY_KEY=fi_sk_... python quickstart.py
```

Each folder has its own dependencies. Set `FIN_INTEGRITY_KEY` (and `STRIPE_WEBHOOK_SECRET` where a webhook is involved) from your fin·integrity dashboard.

## Money model

Always **integer minor units** + ISO-4217 currency — never floats. `4999` = `$49.99`; `1000` = `¥1000` (JPY, zero-decimal). Send transaction metadata, **never card numbers or secrets**.

## License

MIT © fin-integrity
