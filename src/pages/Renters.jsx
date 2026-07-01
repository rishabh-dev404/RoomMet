import React from 'react'

const Renters = ({ user, renters, hostels, renterForm, setRenterForm, addRenter, removeRenter }) => (
    <section className="panel-grid">
        {(user?.role === 'Owner' || user?.role === 'Admin') ? (
            <div className="card">
                <h3>➕ Add Renter</h3>
                <form onSubmit={addRenter} className="stack">
                    <input
                        value={renterForm.name}
                        onChange={(e) => setRenterForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Name"
                        required
                    />
                    <select
                        value={renterForm.hostelId}
                        onChange={(e) => setRenterForm((prev) => ({ ...prev, hostelId: Number(e.target.value) }))}
                        required
                    >
                        <option value="">Select Hostel</option>
                        {hostels.map((h) => (
                            <option key={h.id} value={h.id}>{h.id} - {h.name}</option>
                        ))}
                    </select>
                    <input
                        value={renterForm.room}
                        onChange={(e) => setRenterForm((prev) => ({ ...prev, room: e.target.value }))}
                        placeholder="Room"
                        required
                    />
                    <select
                        value={renterForm.status}
                        onChange={(e) => setRenterForm((prev) => ({ ...prev, status: e.target.value }))}
                    >
                        <option value="Active">Active</option>
                        <option value="Pending">Pending</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                    <button type="submit">➕ Add Renter</button>
                </form>
            </div>
        ) : (
            <div className="card">
                <h3>Renters</h3>
                <p className="muted">Only owners or admins can register renters. Ask your owner to create an account and provide the invite code.</p>
            </div>
        )}

        <div className="card">
            <h3>Renters</h3>
            <div className="stack">
                {renters.length === 0 ? (
                    <p className="muted">No renters found.</p>
                ) : (
                    renters.map((renter) => (
                        <div key={renter.id} className="list-item">
                            <div>
                                <strong>{renter.name}</strong>
                                <p>{renter.hostel} • {renter.room}</p>
                                {renter.inviteCode && <p style={{ fontSize: 12, color: '#9aa' }}>Invite: {renter.inviteCode}</p>}
                            </div>
                            <div className="list-actions">
                                <span>{renter.status}</span>
                                {(user?.role === 'Owner' || user?.role === 'Admin') && (
                                    <button type="button" className="secondary" onClick={() => removeRenter(renter.id)}>Remove</button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    </section>
)

export default Renters
