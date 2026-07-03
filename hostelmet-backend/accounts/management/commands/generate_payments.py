import datetime
import calendar

from django.core.management.base import BaseCommand

from accounts.models import AppUser, Payment, Room


def add_months(orig_date, months):
    month = orig_date.month - 1 + months
    year = orig_date.year + month // 12
    month = month % 12 + 1
    last_day = calendar.monthrange(year, month)[1]
    day = min(orig_date.day, last_day)
    return datetime.date(year, month, day)


class Command(BaseCommand):
    help = 'Generate upcoming N months of payments for all renters (creates if missing)'

    def add_arguments(self, parser):
        parser.add_argument('--months', type=int, default=6, help='How many months ahead to ensure')
        parser.add_argument('--dry-run', action='store_true', help='Do not write to database, just print actions')
        parser.add_argument('--reset', action='store_true', help='Delete existing payments in the generated window before creating new ones')
        parser.add_argument('--delete-only', action='store_true', help='Only delete payments in the generated window and exit')

    def handle(self, *args, **options):
        months = options.get('months', 6)
        dry = options.get('dry_run', False)
        reset = options.get('reset', False)
        delete_only = options.get('delete_only', False)

        self.stdout.write(f"Starting generate_payments: months={months}, dry_run={dry}")

        renters = AppUser.objects.filter(role='Renter')
        created_total = 0
        skipped_total = 0

        today = datetime.date.today()

        for renter in renters:
            # determine last payment date
            last_payment = Payment.objects.filter(renter=renter).order_by('start_date').last()
            if last_payment and last_payment.start_date:
                base_date = last_payment.start_date
            else:
                # use today shifted to renter's preferred day if possible
                base_date = today

            # create next `months` payments starting from base_date + 1 month
            next_start = add_months(base_date, 1)
            # collect labels for this renter's window
            labels = []
            temp_start = next_start
            for i in range(months):
                labels.append(temp_start.strftime('%B %Y'))
                temp_start = add_months(temp_start, 1)

            # delete existing payments in this window if requested
            if delete_only or reset:
                to_delete = Payment.objects.filter(renter=renter, month__in=labels)
                count = to_delete.count()
                self.stdout.write(f"Found {count} existing payments for {renter.name} in window: {labels}")
                if count and not dry:
                    to_delete.delete()
                    self.stdout.write(f"Deleted {count} payments for {renter.name}")
                elif count and dry:
                    self.stdout.write(f"Dry-run: would delete {count} payments for {renter.name}")
                if delete_only:
                    skipped_total += count
                    continue

            # now create payments for labels
            temp_start = next_start
            for label in labels:
                exists = Payment.objects.filter(renter=renter, month=label).exists()
                if exists:
                    skipped_total += 1
                    self.stdout.write(f"Skipping existing {renter.name} - {label}")
                else:
                    # determine rent amount from room if available
                    amount = 0
                    if renter.hostel and renter.room:
                        room_obj = Room.objects.filter(hostel=renter.hostel, number=renter.room).first()
                        if room_obj:
                            amount = room_obj.rent

                    due_date = temp_start + datetime.timedelta(days=5)
                    self.stdout.write(f"Will create payment for {renter.name}: {label} amount={amount} start={temp_start} due={due_date}")
                    if not dry:
                        Payment.objects.create(
                            renter=renter,
                            month=label,
                            amount=int(amount),
                            status='Pending',
                            start_date=temp_start,
                            due_date=due_date,
                        )
                        created_total += 1

                temp_start = add_months(temp_start, 1)

        self.stdout.write(self.style.SUCCESS(f"Done. Created: {created_total}, Skipped: {skipped_total}"))
