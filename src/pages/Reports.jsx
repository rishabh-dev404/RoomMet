import React from 'react'

const Reports = ({ reports, occupiedRooms, rooms, activeRenters, complaints, totalRevenue }) => (
    <div className="card">
        <h3>Reports</h3>
        <div className="stats-grid">
            <div className="stat-card">
                <p>Occupancy</p>
                <strong>{occupiedRooms}/{rooms.length} rooms</strong>
            </div>
            <div className="stat-card">
                <p>Active Renters</p>
                <strong>{activeRenters}</strong>
            </div>
            <div className="stat-card">
                <p>Complaints</p>
                <strong>{complaints.length}</strong>
            </div>
            <div className="stat-card">
                <p>Revenue</p>
                <strong>₹{totalRevenue.toLocaleString('en-IN')}</strong>
            </div>
        </div>
        {reports && (
            <div className="stack" style={{ marginTop: '1rem' }}>
                <h4>Detailed Reports</h4>
                <p>Total Rent Collected: ₹{reports.totalRent || 0}</p>
                <p>Pending Payments: {reports.pendingPayments || 0}</p>
                <p>Occupancy Rate: {reports.occupancyRate || 0}%</p>
            </div>
        )}
    </div>
)

export default Reports
