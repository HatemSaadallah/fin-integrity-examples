import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

from fin_integrity_django import get_client


@csrf_exempt
@require_POST
def checkout(request):
    body = json.loads(request.body or "{}")
    # ... your payment + ledger logic ...

    # Record the ledger side with the SAME reference the Stripe webhook will see.
    get_client().ledger.record(
        type="payment",
        reference=body["reference"],
        external_id=f"journal_{body['reference']}",
        amount_minor=body["amount_minor"],
        currency=body["currency"],
    )
    return JsonResponse({"ok": True})
