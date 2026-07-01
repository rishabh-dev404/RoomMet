import React from 'react'

const Renters = ({ user, renters, hostels, renterForm, setRenterForm, addRenter, removeRenter, paymentForm, setPaymentForm, addPayment }) => (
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

        {user?.role !== 'Renter' && (
            <div className="card">
                <h3>➕ Schedule Advance Rent</h3>
                <form onSubmit={addPayment} className="stack">
                    <select
                        value={paymentForm.renterId}
                        onChange={(e) => setPaymentForm((prev) => ({ ...prev, renterId: Number(e.target.value) }))}
                        required
                    >
                        <option value="">Select Renter</option>
                        {renters.map((renter) => (
                            <option key={renter.id} value={renter.id}>{renter.name} • {renter.hostel}</option>
                        ))}
                    </select>
                    <input
                        type="date"
                        value={paymentForm.startDate}
                        onChange={(e) => setPaymentForm((prev) => ({ ...prev, startDate: e.target.value }))}
                        required
                    />
                    <input
                        type="date"
                        value={paymentForm.dueDate}
                        onChange={(e) => setPaymentForm((prev) => ({ ...prev, dueDate: e.target.value }))}
                        required
                    />
                    <input
                        type="number"
                        value={paymentForm.amount}
                        onChange={(e) => setPaymentForm((prev) => ({ ...prev, amount: Number(e.target.value) }))}
                        placeholder="Amount"
                        required
                    />
                    <button type="submit">➕ Schedule Rent</button>
                </form>
                <p className="muted">Rent starts on the selected date and is due by the selected due date.</p>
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
