// Frontend React Code - Optimized for Mobile with Backend Integration Ready

import { useState, useEffect } from 'react'
import './App.css'
import api from './services'
import {
  Dashboard,
  Hostels,
  Rooms,
  Renters,
  Payments,
  Complaints,
  Notices,
  Chat,
  Reports,
  Profile,
  ApiData
} from './pages'

const navItems = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'hostels', label: 'Hostels' },
  { key: 'rooms', label: 'Rooms' },
  { key: 'renters', label: 'Renters' },
  { key: 'payments', label: 'Payments' },
  { key: 'complaints', label: 'Complaints' },
  { key: 'notices', label: 'Notices' },
  { key: 'chat', label: 'Chat' },
  { key: 'reports', label: 'Reports' },
  { key: 'api-data', label: 'API Data' },
  { key: 'profile', label: 'Profile' }
]

const moduleIcons = {
  dashboard: '📈',
  hostels: '🏠',
  rooms: '🛏️',
  renters: '🧑‍🤝‍🧑',
  payments: '💳',
  complaints: '⚠️',
  notices: '📢',
  chat: '💬',
  reports: '📊',
  profile: '👤'
}

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [activePage, setActivePage] = useState('dashboard')
  const [hostels, setHostels] = useState([])
  const [rooms, setRooms] = useState([])
  const [renters, setRenters] = useState([])
  const [payments, setPayments] = useState([])
  const [complaints, setComplaints] = useState([])
  const [notices, setNotices] = useState([])
  const [chats, setChats] = useState([])
  const [reports, setReports] = useState(null)
  const [message, setMessage] = useState('')
  const [hostelForm, setHostelForm] = useState({ name: '', city: '', type: 'Boys' })
  const [roomForm, setRoomForm] = useState({ hostelId: '', number: '', type: 'Single', rent: '', status: 'Vacant' })
  const [renterForm, setRenterForm] = useState({ name: '', hostelId: '', room: '', status: 'Active' })
  const [paymentForm, setPaymentForm] = useState({ renter: '', month: '', amount: '', type: 'Rent', startDate: '' })
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ username: '', password: '', name: '', role: 'Owner', hostelId: '', room: '' })
  const [identityForm, setIdentityForm] = useState({ aadhaar: '', idCardType: 'Aadhar', idNumber: '', phone: '', extraDetails: '' })
  const [menuOpen, setMenuOpen] = useState(false)

  async function handleLoginSubmit(event) {
    event.preventDefault()
    if (!authForm.username.trim()) {
      alert('Please enter email or invite code.')
      return
    }
    setLoading(true)
    try {
      const response = await api.login({ username: authForm.username, password: authForm.password || undefined })
      localStorage.setItem('token', response.token)
      setUser(response.user)
      setActivePage('dashboard')
    } catch (error) {
      alert('Login failed. Please check your credentials or invite code.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSignup(event) {
    event.preventDefault()
    if (!authForm.name.trim() || !authForm.username.trim() || !authForm.password.trim()) {
      alert('Please fill all required signup fields.')
      return
    }
    setLoading(true)
    try {
      const payload = {
        name: authForm.name,
        email: authForm.username,
        username: authForm.username,
        password: authForm.password,
        role: authForm.role,
      }
      if (authForm.role === 'Renter') {
        alert('Renter signup is disabled. Ask your owner to add you.')
        setLoading(false)
        return
      }
      const response = await api.signup(payload)
      localStorage.setItem('token', response.token)
      setUser(response.user)
      setActivePage('dashboard')
    } catch (error) {
      alert('Signup failed. ' + error.message)
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function addPayment(event) {
    event.preventDefault()
    if (!paymentForm.renter.trim() || !paymentForm.amount || !paymentForm.startDate) {
      alert('Please complete the payment form.')
      return
    }
    try {
      const monthLabel = paymentForm.month || new Date(paymentForm.startDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
      const payload = {
        ...paymentForm,
        month: monthLabel,
      }
      const newPayment = await api.createPayment(payload)
      setPayments(prev => [newPayment, ...prev])
      setPaymentForm({ renter: '', month: '', amount: '', type: 'Rent', startDate: '' })
      alert('Advance rent scheduled successfully!')
    } catch (error) {
      alert('Failed to create payment: ' + error.message)
    }
  }

  // Load data when user logs in
  useEffect(() => {
    if (user) {
      loadAllData()
    }
  }, [user])

  useEffect(() => {
    const fetchHostels = async () => {
      try {
        const data = await api.getHostels()
        setHostels(data)
      } catch (error) {
        console.error('Unable to load hostels for signup', error)
      }
    }
    fetchHostels()
  }, [])

  useEffect(() => {
    if (user?.role === 'Renter') {
      const myRenter = renters.find((r) => r.id === user.renterId) || {}
      setIdentityForm({
        aadhaar: myRenter.aadhaar || '',
        idCardType: myRenter.idCardType || 'Aadhar',
        idNumber: myRenter.idNumber || '',
        phone: myRenter.phone || '',
        extraDetails: myRenter.extraDetails || '',
      })
    }
  }, [user, renters])

  const loadAllData = async () => {
    setLoading(true)
    try {
      const [hostelsData, roomsData, rentersData, paymentsData, complaintsData, noticesData, chatsData, reportsData] = await Promise.all([
        api.getHostels(),
        api.getRooms(),
        api.getRenters(),
        api.getPayments(),
        api.getComplaints(),
        api.getNotices(),
        api.getMessages(),
        api.getReports()
      ])
      setHostels(hostelsData)
      setRooms(roomsData)
      setRenters(rentersData)
      setPayments(paymentsData)
      setComplaints(complaintsData)
      setNotices(noticesData)
      setChats(chatsData)
      setReports(reportsData)
    } catch (error) {
      console.error('Error loading data:', error)
      alert('Failed to load data. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  // Scope data for owners
  const ownerHostels = user?.role === 'Owner' ? hostels.filter(h => h.ownerId === user.id) : hostels
  const ownerHostelIds = ownerHostels.map(h => h.id)
  const ownerRooms = user?.role === 'Owner' ? rooms.filter(r => ownerHostelIds.includes(r.hostelId)) : rooms
  const ownerRenters = user?.role === 'Owner' ? renters.filter(rr => rr.ownerId === user.id) : renters
  const ownerPayments = user?.role === 'Owner'
    ? payments.filter(p => ownerRenters.some(rr => rr.id === p.renterId || rr.name === p.renter))
    : payments

  const totalRevenue = ownerPayments.reduce((sum, item) => sum + item.amount, 0)
  const occupiedRooms = ownerRooms.filter((room) => room.status === 'Occupied').length
  const activeRenters = ownerRenters.filter((renter) => renter.status === 'Active').length

  const visibleNav = (user?.role === 'Renter')
    ? navItems.filter(i => ['dashboard', 'profile', 'payments', 'complaints', 'chat', 'notices'].includes(i.key))
    : navItems

  async function handleLogin(role) {
    setLoading(true)
    try {
      // In production, use actual login with credentials
      const credentials = {
        username: role === 'owner' ? 'owner@hostelmet.com' :
          role === 'renter' ? 'renter@hostelmet.com' : 'admin@hostelmet.com',
        password: 'password123'
      }
      const response = await api.login(credentials)
      localStorage.setItem('token', response.token)
      setUser(response.user)
      setActivePage('dashboard')
    } catch (error) {
      alert('Login failed. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    try {
      await api.logout()
      localStorage.removeItem('token')
      setUser(null)
      setHostels([])
      setRooms([])
      setRenters([])
      setPayments([])
      setComplaints([])
      setNotices([])
      setChats([])
    } catch (error) {
      console.error('Logout error:', error)
      // Still logout locally if API fails
      localStorage.removeItem('token')
      setUser(null)
    }
  }

  async function addHostel(event) {
    event.preventDefault()
    if (user?.role !== 'Owner' && user?.role !== 'Admin') {
      alert('Only owners or admins can add hostels.')
      return
    }
    if (!hostelForm.name.trim()) return

    try {
      const newHostel = await api.createHostel({ ...hostelForm, ownerId: user?.id })
      setHostels(prev => [newHostel, ...prev])
      setHostelForm({ name: '', city: '', type: 'Boys' })
      alert('Hostel added successfully!')
    } catch (error) {
      alert('Failed to add hostel: ' + error.message)
    }
  }

  async function removeHostel(hostelId) {
    try {
      await api.deleteHostel(hostelId)
      setHostels(prev => prev.filter((hostel) => hostel.id !== hostelId))
      alert('Hostel removed successfully!')
    } catch (error) {
      alert('Failed to remove hostel: ' + error.message)
    }
  }

  async function addRoom(event) {
    event.preventDefault()
    if (!roomForm.number.trim() || !roomForm.hostelId) {
      alert('Please fill all required fields')
      return
    }

    try {
      const newRoom = await api.createRoom(roomForm)
      setRooms(prev => [newRoom, ...prev])
      setRoomForm({ hostelId: roomForm.hostelId, number: '', type: 'Single', rent: '', status: 'Vacant' })
      alert('Room added successfully!')
    } catch (error) {
      alert('Failed to add room: ' + error.message)
    }
  }

  async function addRenter(event) {
    event.preventDefault()
    if (user?.role !== 'Owner' && user?.role !== 'Admin') {
      alert('Only owners or admins can add renters.')
      return
    }
    if (!renterForm.name.trim()) return
    if (user?.role === 'Owner' && !ownerHostelIds.includes(renterForm.hostelId)) {
      alert('You can only add renters to your own hostel.')
      return
    }

    try {
      const newRenter = await api.createRenter(renterForm)
      setRenters(prev => [newRenter, ...prev])
      setRenterForm({ name: '', hostelId: renterForm.hostelId || '', room: '', status: 'Active' })
      alert(`Renter added successfully! Share this invite code with them: ${newRenter.inviteCode || 'N/A'}`)
    } catch (error) {
      alert('Failed to add renter: ' + error.message)
    }
  }

  async function removeRenter(renterId) {
    try {
      await api.deleteRenter(renterId)
      setRenters(prev => prev.filter((renter) => renter.id !== renterId))
      alert('Renter removed successfully!')
    } catch (error) {
      alert('Failed to remove renter: ' + error.message)
    }
  }

  async function updateRenter(renterId, data) {
    try {
      const updatedRenter = await api.updateRenterInfo(renterId, data)
      setRenters(prev => prev.map((renter) => renter.id === updatedRenter.id ? updatedRenter : renter))
      alert('Renter updated successfully!')
      return updatedRenter
    } catch (error) {
      alert('Failed to update renter: ' + error.message)
      throw error
    }
  }

  async function payNow(paymentId) {
    try {
      await api.payPayment(paymentId)
      setPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status: 'Paid' } : p))
      alert('Payment recorded successfully!')
    } catch (error) {
      alert('Failed to process payment: ' + error.message)
    }
  }

  async function updateRenterProfile(event) {
    event.preventDefault()
    try {
      const updatedRenter = await api.updateRenterInfo(user.renterId, identityForm)
      setRenters((prev) => prev.map((r) => (r.id === updatedRenter.id ? updatedRenter : r)))
      setUser((prev) => ({ ...prev, ...identityForm }))
      alert('Renter information updated successfully!')
    } catch (error) {
      alert('Failed to update renter details: ' + error.message)
    }
  }

  async function addComplaintForMe(title, body) {
    if (!title.trim()) return
    const myRenter = renters.find(r => r.id === user?.renterId) || renters[0]
    try {
      const newComplaint = await api.createComplaint({
        title,
        body,
        renter: myRenter.name,
        hostel: myRenter.hostel
      })
      setComplaints(prev => [newComplaint, ...prev])
      alert('Complaint submitted successfully!')
    } catch (error) {
      alert('Failed to submit complaint: ' + error.message)
    }
  }

  async function sendChatToOwner(threadId, text) {
    if (!text || !threadId) return
    try {
      const newMessage = await api.sendMessage({
        threadId,
        message: text,
        sender: 'Renter'
      })
      setChats(prev => [...prev, newMessage])
      setMessage('')
    } catch (error) {
      alert('Failed to send message: ' + error.message)
    }
  }

  async function addNotice(event) {
    event.preventDefault()
    const title = event.target.title.value
    const body = event.target.body.value
    if (!title.trim()) return

    try {
      const newNotice = await api.createNotice({ title, body })
      setNotices(prev => [newNotice, ...prev])
      event.target.reset()
      alert('Notice published successfully!')
    } catch (error) {
      alert('Failed to publish notice: ' + error.message)
    }
  }

  async function sendMessage(event) {
    event.preventDefault()
    if (!message.trim()) return

    try {
      const newMessage = await api.sendMessage({
        message,
        sender: user.name
      })
      setChats(prev => [...prev, newMessage])
      setMessage('')
    } catch (error) {
      alert('Failed to send message: ' + error.message)
    }
  }

  function renderDashboard() {
    if (user?.role === 'Renter') {
      const myRenter = renters.find(r => r.id === user.renterId || r.id === user.id) || null
      const loadingRenterData = !myRenter && renters.length === 0

      if (loadingRenterData) {
        return (
          <div className="card" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div className="loading-spinner">⏳</div>
            <p>Loading renter data...</p>
          </div>
        )
      }

      if (!myRenter) {
        return (
          <div className="card" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <p className="muted">Renter profile not found. Please contact your owner.</p>
          </div>
        )
      }

      const roomInfo = rooms.find(rr => rr.hostelId === myRenter.hostelId && rr.number === myRenter.room)
      const myPending = payments.find(p => p.renter === myRenter.name && p.status !== 'Paid')
      const latestNotices = notices.slice(-3).reverse()

      return (
        <section className="assigned-wrap">
          <div className="assigned-card card">
            <div className="assigned-header">
              <div className="assigned-emoji">🛏️</div>
              <div>
                <h3>Your Room</h3>
                <p className="muted">{myRenter.hostel}</p>
              </div>
            </div>

            <div className="assigned-main">
              <div className="room-number">{myRenter.room}</div>
              <div className="room-details">
                <p className="muted">Rent</p>
                <p className="big-amount">₹{roomInfo?.rent ?? 'TBA'}</p>
                <p className="muted">Due: {myPending ? myPending.month : 'No pending payments'}</p>
              </div>
            </div>

            <div className="assigned-actions">
              <button onClick={() => setActivePage('chat')}>Contact Owner</button>
              <button className="secondary" onClick={() => setActivePage('payments')}>View Payments</button>
            </div>
          </div>

          <div className="card notices-card">
            <div className="card-header">
              <h3>Announcements</h3>
              <p className="muted">Latest updates for your hostel</p>
            </div>
            {latestNotices.length === 0 ? (
              <p className="muted">No announcements yet.</p>
            ) : (
              latestNotices.map((notice) => (
                <div key={notice.id} className="list-item">
                  <strong>{notice.title}</strong>
                  <p>{notice.body}</p>
                </div>
              ))
            )}
          </div>

          <div className="card module-bar">
            {visibleNav.map((m) => (
              <button key={m.key} onClick={() => setActivePage(m.key)} className="module-btn">
                <div className="module-emoji">{moduleIcons[m.key] || '🔹'}</div>
                <div className="module-label">{m.label}</div>
              </button>
            ))}
          </div>
        </section>
      )
    }

    return <Dashboard
      user={user}
      onNavigate={setActivePage}
      ownerHostels={ownerHostels}
      ownerRooms={ownerRooms}
      ownerRenters={ownerRenters}
      ownerPayments={ownerPayments}
      notices={notices}
      reports={reports}
      totalRevenue={totalRevenue}
    />
  }

  function renderContent() {
    if (loading) {
      return (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <div className="loading-spinner">⏳</div>
          <p>Loading...</p>
        </div>
      )
    }

    switch (activePage) {
      case 'dashboard':
        return renderDashboard()
      case 'hostels':
        return <Hostels user={user} hostels={hostels} hostelForm={hostelForm} setHostelForm={setHostelForm} addHostel={addHostel} removeHostel={removeHostel} />
      case 'rooms':
        return <Rooms rooms={user?.role === 'Owner' ? ownerRooms : rooms} hostels={user?.role === 'Owner' ? ownerHostels : hostels} roomForm={roomForm} setRoomForm={setRoomForm} addRoom={addRoom} />
      case 'renters':
        return <Renters user={user} renters={user?.role === 'Owner' ? ownerRenters : renters} hostels={user?.role === 'Owner' ? ownerHostels : hostels} renterForm={renterForm} setRenterForm={setRenterForm} addRenter={addRenter} removeRenter={removeRenter} updateRenter={updateRenter} />
      case 'payments':
        return <Payments user={user} payments={payments} renters={user?.role === 'Owner' ? ownerRenters : renters} ownerPayments={ownerPayments} payNow={payNow} paymentForm={paymentForm} setPaymentForm={setPaymentForm} addPayment={addPayment} />
      case 'complaints':
        return <Complaints user={user} renters={renters} complaints={complaints} addComplaintForMe={addComplaintForMe} />
      case 'notices':
        return <Notices notices={notices} addNotice={addNotice} />
      case 'chat':
        return <Chat user={user} renters={renters} chats={chats} message={message} setMessage={setMessage} sendChatToOwner={sendChatToOwner} sendMessage={sendMessage} />
      case 'reports':
        return <Reports reports={reports} occupiedRooms={occupiedRooms} rooms={rooms} activeRenters={activeRenters} complaints={complaints} totalRevenue={totalRevenue} />
      case 'api-data':
        return <ApiData hostels={hostels} rooms={rooms} renters={renters} payments={payments} complaints={complaints} notices={notices} chats={chats} reports={reports} />
      case 'profile':
        return <Profile user={user} renters={renters} renter={renters.find((r) => r.id === user.renterId)} identityForm={identityForm} setIdentityForm={setIdentityForm} updateRenterProfile={updateRenterProfile} handleLogout={handleLogout} />
      default:
        return renderDashboard()
    }
  }

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <p className="eyebrow">RoomMet</p>
          <h1>RoomMet — every room in the right hands.</h1>
          <p className="muted">Sign in or sign up to manage rooms, renters, and payments with speed.</p>

          <div className="auth-switch">
            <button type="button" className={authMode === 'login' ? 'active' : ''} onClick={() => setAuthMode('login')}>Login</button>
            <button type="button" className={authMode === 'signup' ? 'active' : ''} onClick={() => setAuthMode('signup')}>Signup</button>
          </div>

          {authMode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="stack auth-form">
              <input
                type="text"
                value={authForm.username}
                onChange={(e) => setAuthForm(prev => ({ ...prev, username: e.target.value }))}
                placeholder="Email or Invite Code"
                required
              />
              <input
                type="password"
                value={authForm.password}
                onChange={(e) => setAuthForm(prev => ({ ...prev, password: e.target.value }))}
                placeholder="Password (optional for renter invite code)"
              />
              <button type="submit">Login</button>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="stack auth-form">
              <input
                value={authForm.name}
                onChange={(e) => setAuthForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Name"
                required
              />
              <input
                type="email"
                value={authForm.username}
                onChange={(e) => setAuthForm(prev => ({ ...prev, username: e.target.value }))}
                placeholder="Email"
                required
              />
              <input
                type="password"
                value={authForm.password}
                onChange={(e) => setAuthForm(prev => ({ ...prev, password: e.target.value }))}
                placeholder="Password"
                required
              />
              <select value={authForm.role} onChange={(e) => setAuthForm(prev => ({ ...prev, role: e.target.value }))}>
                <option value="Owner">Owner</option>
                <option value="Admin">Admin</option>
              </select>
              <button type="submit">Signup</button>
            </form>
          )}

          <div className="auth-actions">
            <button onClick={() => handleLogin('owner')}>Owner Demo</button>
            <button className="secondary" onClick={() => handleLogin('renter')}>Renter Demo</button>
            <button className="secondary" onClick={() => handleLogin('admin')}>Admin Demo</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="top-left">
          <button className="hamburger" onClick={() => setMenuOpen(prev => !prev)} aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
          <div>
            <p className="eyebrow">RoomMet</p>
            <h2>Room management with clarity</h2>
          </div>
        </div>

        <div className="topbar-meta">
          <span>{user.name}</span>
          <span className="badge">{user.role}</span>
        </div>

        {menuOpen && (
          <div className="menu-panel">
            <div className="menu-section">
              <strong>Main</strong>
              {navItems.filter(n => ['dashboard', 'payments', 'complaints', 'chat', 'profile'].includes(n.key)).map(m => (
                <button key={m.key} onClick={() => { setActivePage(m.key); setMenuOpen(false) }} className="menu-item">{moduleIcons[m.key]} {m.label}</button>
              ))}
            </div>
            <div className="menu-section">
              <strong>More</strong>
              {user?.role !== 'Renter' && (
                <>
                  <button className="menu-item" onClick={() => { setActivePage('hostels'); setMenuOpen(false) }}>➕ Add Hostel</button>
                  <button className="menu-item" onClick={() => { setActivePage('rooms'); setMenuOpen(false) }}>➕ Add Room</button>
                  <button className="menu-item" onClick={() => { setActivePage('renters'); setMenuOpen(false) }}>➕ Add Renter</button>
                </>
              )}
              <button className="menu-item" onClick={() => { alert('Open ebook (demo)'); setMenuOpen(false) }}>📚 eBook</button>
              <button className="menu-item" onClick={() => { alert('Rent via KreditBee (demo)'); setMenuOpen(false) }}>💸 Rent via KreditBee</button>
              <button className="menu-item" onClick={() => { alert('Order medicine (demo)'); setMenuOpen(false) }}>🏥 Medicine</button>
            </div>
            <div className="menu-footer">
              <button className="menu-close" onClick={() => setMenuOpen(false)}>Close</button>
            </div>
          </div>
        )}
      </header>

      <nav className="nav-tabs" aria-hidden="true">
        {visibleNav.map((item) => (
          <button key={item.key} className={activePage === item.key ? 'active' : ''} onClick={() => setActivePage(item.key)}>
            {item.label}
          </button>
        ))}
      </nav>

      <main className="main-area">{renderContent()}</main>
    </div>
  )
}

export default App
