import os
import sys
import json
from datetime import date

# ensure project root is on path so 'config' module can be imported
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

os.environ.setdefault('DJANGO_SETTINGS_MODULE','config.settings')
import django
django.setup()

from django.test import Client

c = Client()

hostels_resp = c.get('/api/hostels/')
hostels = []
try:
    hostels = hostels_resp.json()
except Exception:
    pass

hostel_id = hostels[0]['id'] if hostels else 1

payload = {
    'name': 'AutoTest Renter X',
    'hostelId': hostel_id,
    'room': '101',
    'startDate': date.today().replace(day=1).isoformat()
}
resp = c.post('/api/renters/', data=json.dumps(payload), content_type='application/json')
print('create renter status', resp.status_code)
try:
    print('create renter response', json.dumps(resp.json(), indent=2))
except Exception:
    print('create renter text', resp.content[:200])

resp2 = c.get('/api/payments/')
print('payments status', resp2.status_code)
try:
    payments = resp2.json()
    print('total payments:', len(payments))
    for p in payments[-8:]:
        print(json.dumps(p, indent=2))
except Exception:
    print('payments text', resp2.content[:500])
