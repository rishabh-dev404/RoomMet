import os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

os.environ.setdefault('DJANGO_SETTINGS_MODULE','config.settings')
import django
django.setup()

from accounts.models import Payment, AppUser
r = AppUser.objects.filter(name='AutoTest Renter X').first()
print('renter found', bool(r), r.id if r else None)
if r:
    ps = list(Payment.objects.filter(renter=r).values())
    print('payments for renter count', len(ps))
    for p in ps:
        print(p)
