from django.contrib import admin

from .models import AppUser, Chat, Complaint, Hostel, Notice, Payment, Room


admin.site.register(AppUser)
admin.site.register(Hostel)
admin.site.register(Room)
admin.site.register(Payment)
admin.site.register(Complaint)
admin.site.register(Notice)
admin.site.register(Chat)
