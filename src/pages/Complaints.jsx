import React from 'react'

const Complaints = ({ user, renters, complaints, addComplaintForMe }) => {
    if (user?.role === 'Renter') {
        const myRenter = renters.find(r => r.id === user.renterId) || renters[0]
        return (
            <section className="panel-grid">
                <div className="card">
                    <h3>Send Complaint</h3>
                    <form onSubmit={(e) => { e.preventDefault(); addComplaintForMe(e.target.title.value, e.target.body.value); e.target.reset(); }} className="stack">
                        <input name="title" placeholder="Issue title" required />
                        <textarea name="body" rows={3} placeholder="Describe the issue" required />
                        <button type="submit">Submit</button>
                    </form>
                </div>
                <div className="card">
                    <h3>Your Complaints</h3>
                    <div className="stack">
                        {complaints.filter(c => c.renter === myRenter.name).map((item) => (
                            <div key={item.id} className="list-item">
                                <div>
                                    <strong>{item.title}</strong>
                                    <p>{item.hostel}</p>
                                    <p className="muted">{item.body}</p>
                                </div>
                                <span>{item.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        )
    }

    return (
        <div className="card">
            <h3>Complaints</h3>
            <div className="stack">
                {complaints.length === 0 ? (
                    <p className="muted">No complaints found.</p>
                ) : (
                    complaints.map((item) => (
                        <div key={item.id} className="list-item">
                            <div>
                                <strong>{item.title}</strong>
                                <p>{item.renter}</p>
                            </div>
                            <span>{item.status}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default Complaints
