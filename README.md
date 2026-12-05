# angela examples

Runnable integration examples for [**angela**](https://github.com/useangela/angela-python) — reconciliation-as-you-code. Capture your payment-processor events **and** your internal ledger entries from your backend, and Angela continuously matches them, surfacing missing entries, duplicates, missing refunds, and amount/currency mismatches as incidents.

Every example follows the same two-sided pattern:

1. **Processor side** — what actually moved (Stripe payment/refund), captured automatically by the framework adapter.
2. **Ledger side** — your own books, recorded with the **same `reference`**.

Angela matches the two by `reference` + `type`, then **compares** amount and currency — so a wrong amount surfaces as an incident instead of silently failing to match.

## Packages & examples

| Runtime | Package | Example |
|---|---|---|
| Node.js | [`@useangela/node`](https://github.com/useangela/angela-node) | [`node/`](./node) |
| Express | [`@useangela/express`](https://github.com/useangela/angela-express) | [`express/`](./express) |
| NestJS | [`@useangela/nestjs`](https://github.com/useangela/angela-nestjs) | [`nestjs/`](./nestjs) |
| Medusa | [`@useangela/medusa`](https://github.com/useangela/angela-medusa) | [`medusa/`](./medusa) |
| Python | [`angela`](https://github.com/useangela/angela-python) | [`python/`](./python) |
| Django | [`angela-django`](https://github.com/useangela/angela-django) | [`django/`](./django) |
| FastAPI | [`angela-fastapi`](https://github.com/useangela/angela-fastapi) | [`fastapi/`](./fastapi) |

## Running

Node examples:

```bash
cd node && npm install && ANGELA_KEY=ag_sk_... node index.js
```

Python examples:

```bash
cd python && pip install -r requirements.txt && ANGELA_KEY=ag_sk_... python quickstart.py
```

Each folder has its own dependencies. Set `ANGELA_KEY` (and `STRIPE_WEBHOOK_SECRET` where a webhook is involved) from your Angela dashboard.

## Money model

Always **integer minor units** + ISO-4217 currency — never floats. `4999` = `$49.99`; `1000` = `¥1000` (JPY, zero-decimal). Send transaction metadata, **never card numbers or secrets**.

## License

MIT © angela
