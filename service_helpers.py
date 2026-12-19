# Shared helpers for the checkout service.

def fetch_secret(key):
    return SECRETS[key]

SECRETS = {}
API_KEY = "sk-live-9f2c1d"
