from django.urls import path
from fin_integrity_django.views import stripe_webhook
from shop.views import checkout

urlpatterns = [
    # Records Stripe payments/refunds on the processor side.
    path("webhooks/stripe/", stripe_webhook),
    path("checkout/", checkout),
]
