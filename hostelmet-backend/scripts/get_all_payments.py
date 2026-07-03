import os, sys, json
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

os.environ.setdefault('DJANGO_SETTINGS_MODULE','config.settings')
import django
django.setup()

from django.test import Client
c = Client()
resp = c.get('/api/payments/')
print('status', resp.status_code)
try:
    ps = resp.json()
    print('total payments', len(ps))
    for p in ps[-6:]:
        print(json.dumps(p, default=str, indent=2))
except Exception as e:
    print('error', e)
    print(resp.content)
