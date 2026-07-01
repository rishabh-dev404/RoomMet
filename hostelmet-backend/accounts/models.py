from django.contrib.auth.hashers import check_password, make_password
from django.db import models


class AppUser(models.Model):
    ROLE_CHOICES = [
        ('Owner', 'Owner'),
        ('Renter', 'Renter'),
        ('Admin', 'Admin'),
    ]

    username = models.CharField(max_length=150, unique=True)
    email = models.EmailField(blank=True)
    name = models.CharField(max_length=255)
    password = models.CharField(max_length=128)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='Renter')
    owner = models.ForeignKey(
        'self',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='tenant_users'
    )
    hostel = models.ForeignKey(
        'Hostel',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='renters'
    )
    room = models.CharField(max_length=50, blank=True)
    status = models.CharField(max_length=50, default='Active')
    invite_code = models.CharField(max_length=150, unique=True, null=True, blank=True)
    phone = models.CharField(max_length=50, blank=True)
    aadhaar = models.CharField(max_length=50, blank=True)
    id_card_type = models.CharField(max_length=50, blank=True)
    id_number = models.CharField(max_length=50, blank=True)
    extra_details = models.TextField(blank=True)

    def __str__(self):
        return f"{self.name} ({self.username})"

    def set_password(self, raw_password):
        self.password = make_password(raw_password)

    def check_password(self, raw_password):
        return check_password(raw_password, self.password)


class Hostel(models.Model):
    owner = models.ForeignKey(
        AppUser,
        on_delete=models.CASCADE,
        related_name='hostels'
    )
    name = models.CharField(max_length=255)
    city = models.CharField(max_length=255)
    hostel_type = models.CharField(max_length=50, default='Boys')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Room(models.Model):
    hostel = models.ForeignKey(
        Hostel,
        on_delete=models.CASCADE,
        related_name='rooms'
    )
    number = models.CharField(max_length=50)
    room_type = models.CharField(max_length=50, default='Single')
    rent = models.PositiveIntegerField(default=0)
    status = models.CharField(max_length=50, default='Vacant')

    class Meta:
        unique_together = ('hostel', 'number')

    def __str__(self):
        return f"{self.hostel.name} - {self.number}"


class Payment(models.Model):
    renter = models.ForeignKey(
        AppUser,
        on_delete=models.CASCADE,
        related_name='payments'
    )
    month = models.CharField(max_length=100)
    amount = models.PositiveIntegerField(default=0)
    status = models.CharField(max_length=50, default='Pending')
    start_date = models.DateField(null=True, blank=True)
    due_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.renter.name} - {self.month}"


class Complaint(models.Model):
    renter = models.ForeignKey(
        AppUser,
        on_delete=models.CASCADE,
        related_name='complaints'
    )
    hostel = models.ForeignKey(
        Hostel,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='complaints'
    )
    title = models.CharField(max_length=255)
    body = models.TextField(blank=True)
    status = models.CharField(max_length=50, default='Open')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Notice(models.Model):
    title = models.CharField(max_length=255)
    body = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Chat(models.Model):
    thread_id = models.PositiveIntegerField()
    sender = models.CharField(max_length=50)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Thread {self.thread_id} - {self.sender}"
