import json
from django.http import JsonResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import AppUser, Chat, Complaint, Hostel, Notice, Payment, Room


def api_response(data, status=200):
    return JsonResponse(data, safe=isinstance(data, (dict, list)), status=status)


def api_root(request):
    return JsonResponse({
        'endpoints': {
            'ping': '/api/ping/',
            'hostels': '/api/hostels/',
            'rooms': '/api/rooms/',
            'renters': '/api/renters/',
            'payments': '/api/payments/',
            'complaints': '/api/complaints/',
            'notices': '/api/notices/',
            'chats': '/api/chats/',
            'reports': '/api/reports/',
            'login': '/api/auth/login/',
            'signup': '/api/auth/signup/',
            'logout': '/api/auth/logout/',
        }
    })


def ping(request):
    return JsonResponse({'status': 'ok', 'message': 'Django backend connected'})


def ensure_seed_data():
    if AppUser.objects.exists():
        return

    owner = AppUser(username='owner@roommet.com', email='owner@roommet.com', name='Rajesh Gupta', role='Owner')
    owner.set_password('password123')
    owner.save()

    admin = AppUser(username='admin@roommet.com', email='admin@roommet.com', name='Asha Verma', role='Admin')
    admin.set_password('password123')
    admin.save()

    hostel_a = Hostel.objects.create(owner=owner, name='Sunrise Boys Hostel', city='Mumbai', hostel_type='Boys')
    hostel_b = Hostel.objects.create(owner=owner, name='Green Valley PG', city='Bangalore', hostel_type='Girls')

    Room.objects.create(hostel=hostel_a, number='101', room_type='Single', rent=7500, status='Occupied')
    Room.objects.create(hostel=hostel_a, number='102', room_type='Double', rent=8500, status='Vacant')
    Room.objects.create(hostel=hostel_b, number='201', room_type='Single', rent=9000, status='Occupied')

    renter_a = AppUser(
        username='renter@roommet.com',
        email='renter@roommet.com',
        name='Rahul Sharma',
        role='Renter',
        owner=owner,
        hostel=hostel_a,
        room='101',
        status='Active',
        invite_code='RNT1',
    )
    renter_a.set_password('password123')
    renter_a.save()

    renter_b = AppUser(
        username='renter2@roommet.com',
        email='priya@roommet.com',
        name='Priya Mehta',
        role='Renter',
        owner=owner,
        hostel=hostel_b,
        room='201',
        status='Active',
        invite_code='RNT2',
    )
    renter_b.set_password('password123')
    renter_b.save()

    Payment.objects.create(renter=renter_a, month='May 2026', amount=8000, status='Paid')
    Payment.objects.create(renter=renter_b, month='May 2026', amount=9200, status='Pending')

    Complaint.objects.create(
        renter=renter_a,
        hostel=hostel_a,
        title='WiFi issue',
        body='WiFi is very slow in the evenings.',
        status='Open',
    )
    Complaint.objects.create(
        renter=renter_b,
        hostel=hostel_b,
        title='Water supply',
        body='Water pressure is low on the 2nd floor.',
        status='Resolved',
    )

    Notice.objects.create(title='New house rules', body='Please keep the common area clean.')
    Notice.objects.create(title='Maintenance update', body='Water pipeline work tomorrow morning.')

    Chat.objects.create(thread_id=1, sender='Owner', message='Welcome to RoomMet! Please update your room details.')
    Chat.objects.create(thread_id=1, sender='Renter', message='I have uploaded the documents.')


def normalize_username(username):
    return username.strip() if username else username


def find_user(username, password=None):
    username = normalize_username(username)
    if not username:
        return None

    try:
        user = AppUser.objects.get(username=username)
    except AppUser.DoesNotExist:
        return None

    if password is None:
        return user

    return user if user.check_password(password) else None


def create_user_payload(user):
    payload = {
        'id': user.id,
        'name': user.name,
        'email': user.email,
        'role': user.role,
        'username': user.username,
    }
    if user.role == 'Renter':
        payload.update({
            'hostelId': user.hostel.id if user.hostel else None,
            'hostel': user.hostel.name if user.hostel else 'Unassigned',
            'room': user.room,
            'status': user.status,
            'ownerId': user.owner.id if user.owner else None,
            'inviteCode': user.invite_code,
            'renterId': user.id,
        })
    return payload


def serialize_hostel(hostel):
    rooms = list(hostel.rooms.all())
    occupancy = sum(1 for room in rooms if room.status == 'Occupied')
    return {
        'id': hostel.id,
        'ownerId': hostel.owner.id,
        'name': hostel.name,
        'city': hostel.city,
        'type': hostel.hostel_type,
        'rooms': len(rooms),
        'occupancy': occupancy,
    }


def serialize_room(room):
    return {
        'id': room.id,
        'hostelId': room.hostel.id,
        'number': room.number,
        'type': room.room_type,
        'rent': room.rent,
        'status': room.status,
    }


def serialize_renter(user):
    return {
        'id': user.id,
        'name': user.name,
        'hostelId': user.hostel.id if user.hostel else None,
        'hostel': user.hostel.name if user.hostel else 'Unassigned',
        'room': user.room,
        'ownerId': user.owner.id if user.owner else None,
        'status': user.status,
        'renterId': user.id,
        'inviteCode': user.invite_code,
    }


def serialize_payment(payment):
    return {
        'id': payment.id,
        'renter': payment.renter.name,
        'month': payment.month,
        'amount': payment.amount,
        'status': payment.status,
        'startDate': payment.start_date.isoformat() if payment.start_date else None,
        'dueDate': payment.due_date.isoformat() if payment.due_date else None,
    }


def serialize_complaint(complaint):
    return {
        'id': complaint.id,
        'title': complaint.title,
        'body': complaint.body,
        'renter': complaint.renter.name,
        'hostel': complaint.hostel.name if complaint.hostel else 'Unknown',
        'status': complaint.status,
    }


def serialize_notice(notice):
    return {
        'id': notice.id,
        'title': notice.title,
        'body': notice.body,
    }


def serialize_chat(chat):
    return {
        'id': chat.id,
        'threadId': chat.thread_id,
        'sender': chat.sender,
        'message': chat.message,
    }


def generate_invite_code(base, hostel_id, room):
    code = (base or f"RNT{hostel_id}{room or 'TBA'}").upper().replace(' ', '')
    candidate = code
    suffix = 1
    while AppUser.objects.filter(username=candidate).exists():
        candidate = f"{code}{suffix}"
        suffix += 1
    return candidate


@csrf_exempt
@require_http_methods(['POST'])
def signup(request):
    ensure_seed_data()
    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    name = payload.get('name')
    username = normalize_username(payload.get('username') or payload.get('email'))
    password = payload.get('password')
    role = payload.get('role', 'Renter')
    hostel_id = payload.get('hostelId')
    room = payload.get('room')

    if not name or not username or not password:
        return HttpResponseBadRequest('name, username/email, and password are required')

    if AppUser.objects.filter(username=username).exists():
        return JsonResponse({'error': 'User already exists'}, status=400)

    user = AppUser(
        username=username,
        email=payload.get('email', username),
        name=name,
        role=role,
    )
    user.set_password(password)

    if role == 'Renter' and hostel_id:
        hostel = Hostel.objects.filter(id=hostel_id).first()
        user.hostel = hostel
        user.room = room or 'TBA'
        user.status = 'Active'
        user.owner = hostel.owner if hostel else None

    user.save()

    safe_user = create_user_payload(user)
    token = f"token-{user.id}"
    return JsonResponse({'token': token, 'user': safe_user}, status=201)


@csrf_exempt
@require_http_methods(['POST'])
def login(request):
    ensure_seed_data()
    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    username = normalize_username(payload.get('username'))
    password = payload.get('password')
    if not username:
        return HttpResponseBadRequest('username is required')

    user = None
    if password:
        user = find_user(username, password)
    else:
        user = AppUser.objects.filter(username=username, role='Renter').first()

    if not user:
        return JsonResponse({'error': 'Invalid credentials'}, status=401)

    safe_user = create_user_payload(user)
    token = f"token-{user.id}"
    return JsonResponse({'token': token, 'user': safe_user})


@csrf_exempt
@require_http_methods(['POST'])
def logout(request):
    return JsonResponse({'status': 'ok'})


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def get_hostels(request):
    if request.method == 'GET':
        ensure_seed_data()
        hostels = Hostel.objects.all().order_by('id')
        return JsonResponse([serialize_hostel(hostel) for hostel in hostels], safe=False)

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    if not payload.get('name') or not payload.get('city'):
        return HttpResponseBadRequest('Name and city are required')

    owner_id = payload.get('ownerId')
    owner = None
    if owner_id is not None:
        try:
            owner_id = int(owner_id)
        except (TypeError, ValueError):
            owner_id = None

    if owner_id is not None:
        owner = AppUser.objects.filter(id=owner_id).first()

    if not owner:
        return HttpResponseBadRequest('Valid ownerId is required')

    hostel = Hostel.objects.create(
        owner=owner,
        name=payload['name'],
        city=payload['city'],
        hostel_type=payload.get('type', 'Boys'),
    )
    return JsonResponse(serialize_hostel(hostel), status=201)


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def get_rooms(request):
    if request.method == 'GET':
        ensure_seed_data()
        rooms = Room.objects.all().order_by('id')
        return JsonResponse([serialize_room(room) for room in rooms], safe=False)

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    hostel_id = payload.get('hostelId')
    number = payload.get('number')
    rent = payload.get('rent')
    if not hostel_id or not number or rent is None:
        return HttpResponseBadRequest('hostelId, number, and rent are required')

    hostel = Hostel.objects.filter(id=hostel_id).first()
    if not hostel:
        return HttpResponseBadRequest('Valid hostelId is required')

    room = Room.objects.create(
        hostel=hostel,
        number=number,
        room_type=payload.get('type', 'Single'),
        rent=int(rent),
        status=payload.get('status', 'Vacant'),
    )
    return JsonResponse(serialize_room(room), status=201)


@csrf_exempt
@require_http_methods(['POST'])
def delete_hostel(request, hostel_id):
    hostel = Hostel.objects.filter(id=hostel_id).first()
    if not hostel:
        return JsonResponse({'error': 'Hostel not found'}, status=404)
    hostel.delete()
    return JsonResponse({'status': 'deleted'})


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def get_renters(request):
    if request.method == 'GET':
        ensure_seed_data()
        renters = AppUser.objects.filter(role='Renter').order_by('id')
        return JsonResponse([serialize_renter(r) for r in renters], safe=False)

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    name = payload.get('name')
    hostel_id = payload.get('hostelId')
    if not name or not hostel_id:
        return HttpResponseBadRequest('Name and hostelId are required')

    hostel = Hostel.objects.filter(id=hostel_id).first()
    if not hostel:
        return HttpResponseBadRequest('Valid hostelId is required')

    invite_code = payload.get('inviteCode') or generate_invite_code(name, hostel_id, payload.get('room', 'TBA'))
    if AppUser.objects.filter(username=invite_code).exists():
        invite_code = generate_invite_code(f"{invite_code}", hostel_id, payload.get('room', 'TBA'))

    renter = AppUser(
        username=invite_code,
        email=payload.get('email', f"{invite_code}@hostelmet.local"),
        name=name,
        role='Renter',
        owner=hostel.owner,
        hostel=hostel,
        room=payload.get('room', 'TBA'),
        status=payload.get('status', 'Active'),
        invite_code=invite_code,
    )
    renter.set_password(invite_code)
    renter.save()

    return JsonResponse(serialize_renter(renter), status=201)


@csrf_exempt
@require_http_methods(['POST'])
def delete_renter(request, renter_id):
    renter = AppUser.objects.filter(id=renter_id, role='Renter').first()
    if not renter:
        return JsonResponse({'error': 'Renter not found'}, status=404)
    renter.delete()
    return JsonResponse({'status': 'deleted'})


@csrf_exempt
@require_http_methods(['POST'])
def update_renter_info(request, renter_id):
    renter = AppUser.objects.filter(id=renter_id, role='Renter').first()
    if not renter:
        return JsonResponse({'error': 'Renter not found'}, status=404)

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    for field in ['aadhaar', 'idCardType', 'idNumber', 'phone', 'extraDetails']:
        if field in payload:
            if field == 'idCardType':
                renter.id_card_type = payload[field]
            elif field == 'idNumber':
                renter.id_number = payload[field]
            elif field == 'extraDetails':
                renter.extra_details = payload[field]
            else:
                setattr(renter, field, payload[field])

    renter.save()
    return JsonResponse(serialize_renter(renter))


def resolve_renter(payload):
    renter_id = payload.get('renterId')
    renter_name = payload.get('renter')
    renter = None
    if renter_id:
        renter = AppUser.objects.filter(id=renter_id, role='Renter').first()
    if not renter and renter_name:
        renter = AppUser.objects.filter(name=renter_name, role='Renter').first()
    return renter


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def get_payments(request):
    if request.method == 'GET':
        ensure_seed_data()
        payments = Payment.objects.all().order_by('id')
        return JsonResponse([serialize_payment(p) for p in payments], safe=False)

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    if (payload.get('renterId') is None and not payload.get('renter')) or not payload.get('amount') or not payload.get('startDate'):
        return HttpResponseBadRequest('renter, amount, and startDate are required')

    renter = resolve_renter(payload)
    if not renter:
        return HttpResponseBadRequest('Valid renter or renterId is required')

    start_date = payload.get('startDate')
    try:
        start_date = datetime.date.fromisoformat(start_date)
    except (TypeError, ValueError):
        return HttpResponseBadRequest('Invalid startDate')

    due_date = payload.get('dueDate')
    if due_date:
        try:
            due_date = datetime.date.fromisoformat(due_date)
        except (TypeError, ValueError):
            return HttpResponseBadRequest('Invalid dueDate')
    else:
        due_date = start_date

    month_label = payload.get('month') or start_date.strftime('%B %Y')

    payment = Payment.objects.create(
        renter=renter,
        month=month_label,
        amount=int(payload['amount']),
        status=payload.get('status', 'Pending'),
        start_date=start_date,
        due_date=due_date,
    )
    return JsonResponse(serialize_payment(payment), status=201)


@csrf_exempt
@require_http_methods(['POST'])
def pay_payment(request, payment_id):
    payment = Payment.objects.filter(id=payment_id).first()
    if not payment:
        return JsonResponse({'error': 'Payment not found'}, status=404)
    payment.status = 'Paid'
    payment.save()
    return JsonResponse(serialize_payment(payment))


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def get_complaints(request):
    if request.method == 'GET':
        ensure_seed_data()
        complaints = Complaint.objects.all().order_by('id')
        return JsonResponse([serialize_complaint(c) for c in complaints], safe=False)

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    if not payload.get('title') or (payload.get('renterId') is None and not payload.get('renter')):
        return HttpResponseBadRequest('title and renter are required')

    renter = resolve_renter(payload)
    if not renter:
        return HttpResponseBadRequest('Valid renter or renterId is required')

    hostel = None
    if payload.get('hostelId'):
        hostel = Hostel.objects.filter(id=payload['hostelId']).first()
    elif renter.hostel:
        hostel = renter.hostel

    complaint = Complaint.objects.create(
        renter=renter,
        hostel=hostel,
        title=payload['title'],
        body=payload.get('body', ''),
        status=payload.get('status', 'Open'),
    )
    return JsonResponse(serialize_complaint(complaint), status=201)


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def get_notices(request):
    if request.method == 'GET':
        ensure_seed_data()
        notices = Notice.objects.all().order_by('id')
        return JsonResponse([serialize_notice(n) for n in notices], safe=False)

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    if not payload.get('title'):
        return HttpResponseBadRequest('title is required')

    notice = Notice.objects.create(
        title=payload['title'],
        body=payload.get('body', ''),
    )
    return JsonResponse(serialize_notice(notice), status=201)


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def get_chats(request):
    if request.method == 'GET':
        ensure_seed_data()
        chats = Chat.objects.all().order_by('id')
        return JsonResponse([serialize_chat(chat) for chat in chats], safe=False)

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponseBadRequest('Invalid JSON')

    if not payload.get('threadId') or not payload.get('sender') or not payload.get('message'):
        return HttpResponseBadRequest('threadId, sender, and message are required')

    chat = Chat.objects.create(
        thread_id=int(payload['threadId']),
        sender=payload['sender'],
        message=payload['message'],
    )
    return JsonResponse(serialize_chat(chat), status=201)


def get_reports(request):
    ensure_seed_data()
    total_rent = sum(payment.amount for payment in Payment.objects.filter(status='Paid'))
    pending_payments = Payment.objects.exclude(status='Paid').count()
    rooms = list(Room.objects.all())
    occupancy_rate = round((sum(1 for room in rooms if room.status == 'Occupied') / len(rooms) * 100) if rooms else 0, 1)
    return JsonResponse({
        'totalRent': total_rent,
        'pendingPayments': pending_payments,
        'occupancyRate': occupancy_rate,
    })
