import os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

os.environ.setdefault('DJANGO_SETTINGS_MODULE','config.settings')
import django
django.setup()

from accounts.models import AppUser, Payment
from datetime import date, timedelta
r = AppUser.objects.filter(name='AutoTest Renter X').first()
print('renter', bool(r), getattr(r, 'id', None))
if r:
    p = Payment.objects.create(renter=r, month=date.today().strftime('%B %Y'), amount=1000, status='Pending', start_date=date.today(), due_date=date.today()+timedelta(days=5))
    print('created payment id', p.id)
    print('payments now', list(Payment.objects.filter(renter=r).values()))
