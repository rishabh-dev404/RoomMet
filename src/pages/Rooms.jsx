import React from 'react'

const Rooms = ({ rooms, hostels, roomForm, setRoomForm, addRoom }) => (
    <section className="panel-grid">
        <div className="card">
            <h3>➕ Add Room</h3>
            <form onSubmit={addRoom} className="stack">
                <select
                    value={roomForm.hostelId}
                    onChange={(e) => setRoomForm((prev) => ({ ...prev, hostelId: Number(e.target.value) }))}
                    required
                >
                    <option value="">Select Hostel</option>
                    {hostels.map((hostel) => (
                        <option key={hostel.id} value={hostel.id}>{hostel.id} - {hostel.name}</option>
                    ))}
                </select>
                <input
                    value={roomForm.number}
                    onChange={(e) => setRoomForm((prev) => ({ ...prev, number: e.target.value }))}
                    placeholder="Room Number"
                    required
                />
                <select
                    value={roomForm.type}
                    onChange={(e) => setRoomForm((prev) => ({ ...prev, type: e.target.value }))}
                >
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Triple">Triple</option>
                </select>
                <input
                    value={roomForm.rent}
                    onChange={(e) => setRoomForm((prev) => ({ ...prev, rent: e.target.value }))}
                    placeholder="Rent"
                    type="number"
                    required
                />
                <select
                    value={roomForm.status}
                    onChange={(e) => setRoomForm((prev) => ({ ...prev, status: e.target.value }))}
                >
                    <option value="Vacant">Vacant</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Maintenance">Maintenance</option>
                </select>
                <button type="submit">➕ Save Room</button>
            </form>
        </div>

        <div className="card">
            <h3>Rooms</h3>
            <div className="stack">
                {rooms.length === 0 ? (
                    <p className="muted">No rooms found. Add your first room!</p>
                ) : (
                    rooms.map((room) => (
                        <div key={room.id} className="list-item">
                            <div>
                                <strong>Room {room.number}</strong>
                                <p>{room.type} • ₹{room.rent}</p>
                            </div>
                            <span>{room.status}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    </section>
)

export default Rooms
