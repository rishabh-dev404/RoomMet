import React from 'react'

const Dashboard = ({ user, onNavigate, ownerHostels, ownerRooms, ownerRenters, ownerPayments, notices, reports, totalRevenue }) => {
    const duePayments = ownerPayments.filter((payment) => payment.status !== 'Paid')
    const rentToCollect = duePayments.reduce((sum, p) => sum + (p.amount || 0), 0)
    const occupancyRate = reports?.occupancyRate ?? 0

    return (
        <section className="hero-panel">
            <div className="card hero-card">
                <p className="eyebrow">RoomMet</p>
                <h2>Owner Dashboard</h2>
                <p className="muted">Collect rent faster, keep every room updated, and manage your renters from one place.</p>

                <div className="dashboard-highlights">
                    <div className="highlight-card">
                        <p>Rent to collect</p>
                        <strong>₹{rentToCollect.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="highlight-card">
                        <p>Pending payments</p>
                        <strong>{duePayments.length}</strong>
                    </div>
                    <div className="highlight-card">
                        <p>Occupancy</p>
                        <strong>{occupancyRate}%</strong>
                    </div>
                </div>
            </div>

            <div className="stats-grid">
                <button type="button" className="stat-card stat-action" onClick={() => onNavigate('hostels')}>
                    <div className="stat-left">🏠</div>
                    <div>
                        <p>Hostels</p>
                        <strong>{ownerHostels.length}</strong>
                        <p className="stat-action-label">Go to Hostels</p>
                    </div>
                </button>
                <button type="button" className="stat-card stat-action" onClick={() => onNavigate('rooms')}>
                    <div className="stat-left">🛏️</div>
                    <div>
                        <p>Rooms</p>
                        <strong>{ownerRooms.length}</strong>
                        <p className="stat-action-label">Go to Rooms</p>
                    </div>
                </button>
                <button type="button" className="stat-card stat-action" onClick={() => onNavigate('renters')}>
                    <div className="stat-left">🧑‍🤝‍🧑</div>
                    <div>
                        <p>Renters</p>
                        <strong>{ownerRenters.length}</strong>
                        <p className="stat-action-label">Go to Renters</p>
                    </div>
                </button>
                <button type="button" className="stat-card stat-action" onClick={() => onNavigate('payments')}>
                    <div className="stat-left">💳</div>
                    <div>
                        <p>Revenue</p>
                        <strong>₹{totalRevenue.toLocaleString('en-IN')}</strong>
                        <p className="stat-action-label">Go to Payments</p>
                    </div>
                </button>
            </div>

            <div className="card notifications-card">
                <div className="card-header">
                    <h3>Notifications</h3>
                    <p className="muted">Latest updates from your hostels</p>
                </div>
                <div className="notification-list">
                    {notices.length > 0 ? (
                        notices.slice(-3).reverse().map((notice) => (
                            <div key={notice.id} className="notification-item">
                                <strong>{notice.title}</strong>
                                <p>{notice.body}</p>
                            </div>
                        ))
                    ) : (
                        <p className="muted">No notifications yet. Add notices or check payments for updates.</p>
                    )}
                </div>
            </div>
        </section>
    )
}

export default Dashboard
