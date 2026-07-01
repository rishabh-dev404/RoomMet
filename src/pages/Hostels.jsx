import React from 'react'

const Hostels = ({ user, hostels, hostelForm, setHostelForm, addHostel, removeHostel }) => (
    <section className="panel-grid">
        {(user?.role === 'Owner' || user?.role === 'Admin') ? (
            <div className="card">
                <h3>➕ Add Hostel</h3>
                <form onSubmit={addHostel} className="stack">
                    <input
                        value={hostelForm.name}
                        onChange={(e) => setHostelForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Hostel Name"
                        required
                    />
                    <input
                        value={hostelForm.city}
                        onChange={(e) => setHostelForm((prev) => ({ ...prev, city: e.target.value }))}
                        placeholder="City"
                        required
                    />
                    <select
                        value={hostelForm.type}
                        onChange={(e) => setHostelForm((prev) => ({ ...prev, type: e.target.value }))}
                    >
                        <option value="Boys">Boys</option>
                        <option value="Girls">Girls</option>
                        <option value="Co-ed">Co-ed</option>
                    </select>
                    <button type="submit">➕ Save Hostel</button>
                </form>
            </div>
        ) : (
            <div className="card">
                <h3>Hostels</h3>
                <p className="muted">Only owners or admins can add hostels. Contact your owner to request new hostels.</p>
            </div>
        )}

        <div className="card">
            <h3>Hostels</h3>
            <div className="stack">
                {hostels.length === 0 ? (
                    <p className="muted">No hostels found. Add your first hostel!</p>
                ) : (
                    hostels.map((hostel) => (
                        <div key={hostel.id} className="list-item">
                            <div>
                                <strong>{hostel.name}</strong>
                                <p>{hostel.city} • {hostel.type}</p>
                            </div>
                            <div className="list-actions">
                                <span>{hostel.rooms || 0}/{hostel.occupancy || 0} rooms</span>
                                {(user?.role === 'Owner' || user?.role === 'Admin') && (
                                    <button type="button" className="secondary" onClick={() => removeHostel(hostel.id)}>Remove</button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    </section>
)

export default Hostels
