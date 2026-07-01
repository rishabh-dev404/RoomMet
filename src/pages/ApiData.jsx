import React from 'react'

const ApiData = ({ hostels, rooms, renters, payments, complaints, notices, chats, reports }) => (
    <section className="panel-grid">
        <div className="card">
            <h3>Raw API Data</h3>
            <p className="muted">This page shows the API responses loaded from the backend.</p>
        </div>

        <div className="card">
            <h3>Hostels</h3>
            <pre>{JSON.stringify(hostels, null, 2)}</pre>
        </div>

        <div className="card">
            <h3>Rooms</h3>
            <pre>{JSON.stringify(rooms, null, 2)}</pre>
        </div>

        <div className="card">
            <h3>Renters</h3>
            <pre>{JSON.stringify(renters, null, 2)}</pre>
        </div>

        <div className="card">
            <h3>Payments</h3>
            <pre>{JSON.stringify(payments, null, 2)}</pre>
        </div>

        <div className="card">
            <h3>Complaints</h3>
            <pre>{JSON.stringify(complaints, null, 2)}</pre>
        </div>

        <div className="card">
            <h3>Notices</h3>
            <pre>{JSON.stringify(notices, null, 2)}</pre>
        </div>

        <div className="card">
            <h3>Chats</h3>
            <pre>{JSON.stringify(chats, null, 2)}</pre>
        </div>

        <div className="card">
            <h3>Reports</h3>
            <pre>{JSON.stringify(reports, null, 2)}</pre>
        </div>
    </section>
)

export default ApiData
