import React, { useState } from 'react'

const Renters = ({ user, renters, hostels, renterForm, setRenterForm, addRenter, removeRenter, updateRenter }) => {
    const [editingRenterId, setEditingRenterId] = useState(null)
    const [editForm, setEditForm] = useState({ name: '', hostelId: '', room: '', status: 'Active' })

    const startEdit = (renter) => {
        setEditingRenterId(renter.id)
        setEditForm({
            name: renter.name,
            hostelId: renter.hostelId || '',
            room: renter.room || '',
            status: renter.status || 'Active',
        })
    }

    const cancelEdit = () => {
        setEditingRenterId(null)
        setEditForm({ name: '', hostelId: '', room: '', status: 'Active' })
    }

    const submitEdit = async (event) => {
        event.preventDefault()
        if (!editForm.name.trim()) {
            alert('Renter name is required.')
            return
        }
        try {
            await updateRenter(editingRenterId, editForm)
            cancelEdit()
        } catch (error) {
            console.error('Failed to update renter:', error)
        }
    }

    return (
        <section className="panel-grid">
            <div className="card">
                {(user?.role === 'Owner' || user?.role === 'Admin') ? (
                    <div>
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
            </div>

            <div className="card">
                <h3>Renters</h3>
                <div className="stack">
                    {renters.length === 0 ? (
                        <p className="muted">No renters found.</p>
                    ) : (
                        renters.map((renter) => (
                            <div key={renter.id} className="list-item">
                                {editingRenterId === renter.id ? (
                                    <form onSubmit={submitEdit} className="stack" style={{ width: '100%' }}>
                                        <input
                                            value={editForm.name}
                                            onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                                            placeholder="Name"
                                            required
                                        />
                                        <select
                                            value={editForm.hostelId}
                                            onChange={(e) => setEditForm(prev => ({ ...prev, hostelId: Number(e.target.value) }))}
                                            required
                                        >
                                            <option value="">Select Hostel</option>
                                            {hostels.map((h) => (
                                                <option key={h.id} value={h.id}>{h.name}</option>
                                            ))}
                                        </select>
                                        <input
                                            value={editForm.room}
                                            onChange={(e) => setEditForm(prev => ({ ...prev, room: e.target.value }))}
                                            placeholder="Room"
                                            required
                                        />
                                        <select
                                            value={editForm.status}
                                            onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                                        >
                                            <option value="Active">Active</option>
                                            <option value="Pending">Pending</option>
                                            <option value="Inactive">Inactive</option>
                                        </select>
                                        <div className="list-actions">
                                            <button type="submit">Save</button>
                                            <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>
                                        </div>
                                    </form>
                                ) : (
                                    <>
                                        <div>
                                            <strong>{renter.name}</strong>
                                            <p>{renter.hostel} • {renter.room}</p>
                                            {renter.inviteCode && <p style={{ fontSize: 12, color: '#9aa' }}>Invite: {renter.inviteCode}</p>}
                                        </div>
                                        <div className="list-actions">
                                            <span>{renter.status}</span>
                                            {(user?.role === 'Owner' || user?.role === 'Admin') && (
                                                <>
                                                    <button type="button" className="secondary" onClick={() => startEdit(renter)}>Edit</button>
                                                    <button type="button" className="secondary" onClick={() => removeRenter(renter.id)}>Remove</button>
                                                </>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </section>
    )
}

export default Renters

