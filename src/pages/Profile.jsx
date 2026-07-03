import React from 'react'

const Profile = ({ user, renter, identityForm, setIdentityForm, updateRenterProfile, handleLogout }) => (
    <div className="card">
        <h3>Profile</h3>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Role:</strong> {user?.role}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        {user?.role === 'Renter' && (
            <>
                <p><strong>Hostel:</strong> {renter?.hostel || user?.hostel || 'Not assigned'}</p>
                <p><strong>Room:</strong> {renter?.room || user?.room || 'Not assigned'}</p>
                <p><strong>Invite Code:</strong> {renter?.inviteCode || user?.inviteCode || 'Not assigned'}</p>
                <div className="divider" />
                <h4>Update ID / Contact Details</h4>
                <form onSubmit={updateRenterProfile} className="stack">
                    <input
                        value={identityForm.aadhaar}
                        onChange={(e) => setIdentityForm(prev => ({ ...prev, aadhaar: e.target.value }))}
                        placeholder="Aadhaar Number"
                    />
                    <select
                        value={identityForm.idCardType}
                        onChange={(e) => setIdentityForm(prev => ({ ...prev, idCardType: e.target.value }))}
                    >
                        <option value="Aadhar">Aadhar</option>
                        <option value="Voter ID">Voter ID</option>
                        <option value="PAN">PAN</option>
                        <option value="Passport">Passport</option>
                    </select>
                    <input
                        value={identityForm.idNumber}
                        onChange={(e) => setIdentityForm(prev => ({ ...prev, idNumber: e.target.value }))}
                        placeholder="ID Number"
                    />
                    <input
                        value={identityForm.phone}
                        onChange={(e) => setIdentityForm(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="Phone Number"
                    />
                    <textarea
                        value={identityForm.extraDetails}
                        onChange={(e) => setIdentityForm(prev => ({ ...prev, extraDetails: e.target.value }))}
                        placeholder="Additional details"
                        rows="3"
                    />
                    <button type="submit">Save Details</button>
                </form>
            </>
        )}
        <button onClick={handleLogout} className="logout-btn">Logout</button>
    </div>
)

export default Profile
