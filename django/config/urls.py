from django.urls import path
from angela_django.views import stripe_webhook
from shop.views import checkout

urlpatterns = [
    # Records Stripe payments/refunds on the processor side.
    path("webhooks/stripe/", stripe_webhook),
    path("checkout/", checkout),
]
