"""Minimal settings showing how to wire fin-integrity-django.
   Merge these keys into your real settings.py."""
import os

INSTALLED_APPS = [
    "django.contrib.contenttypes",
    "django.contrib.auth",
    # ...your apps...
    "fin_integrity_django",
    "shop",
]

# Initialised automatically on app startup (fail-open).
FIN_INTEGRITY = {
    "api_key": os.environ.get("FIN_INTEGRITY_KEY"),
    "environment": "production",
}

STRIPE_WEBHOOK_SECRET = os.environ.get("STRIPE_WEBHOOK_SECRET")

ROOT_URLCONF = "config.urls"
SECRET_KEY = "example-only-not-for-production"
