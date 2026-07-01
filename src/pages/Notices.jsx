import React from 'react'

const Notices = ({ notices, addNotice }) => (
    <section className="panel-grid">
        <div className="card">
            <h3>Create Notice</h3>
            <form onSubmit={addNotice} className="stack">
                <input name="title" placeholder="Title" required />
                <textarea name="body" rows={4} placeholder="Notice message" required />
                <button type="submit">Publish</button>
            </form>
        </div>
        <div className="card">
            <h3>Notices</h3>
            <div className="stack">
                {notices.length === 0 ? (
                    <p className="muted">No notices published.</p>
                ) : (
                    notices.map((notice) => (
                        <div key={notice.id} className="list-item">
                            <div>
                                <strong>{notice.title}</strong>
                                <p>{notice.body}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    </section>
)

export default Notices
