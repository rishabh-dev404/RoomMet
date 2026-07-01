import React from 'react'

const Chat = ({ user, renters, chats, message, setMessage, sendChatToOwner, sendMessage }) => {
    if (user?.role === 'Renter') {
        const myRenter = renters.find(r => r.id === user.renterId) || renters[0]
        const thread = chats.filter(c => c.threadId === myRenter.id)
        return (
            <div className="card chat-card">
                <h3>Chat with Owner</h3>
                <div className="chat-list">
                    {thread.length === 0 && <p className="muted">No messages yet. Send a message to your owner.</p>}
                    {thread.map((chat) => (
                        <div key={chat.id} className={`chat-bubble ${chat.sender === 'Renter' ? 'mine' : ''}`}>
                            <strong>{chat.sender === 'Renter' ? myRenter.name : 'Owner'}</strong>
                            <p>{chat.message}</p>
                        </div>
                    ))}
                </div>
                <form onSubmit={(e) => { e.preventDefault(); sendChatToOwner(myRenter.id, message); setMessage('') }} className="chat-form">
                    <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message owner" required />
                    <button type="submit">Send</button>
                </form>
            </div>
        )
    }

    return (
        <div className="card chat-card">
            <h3>Support Chat</h3>
            <div className="chat-list">
                {chats.map((chat) => (
                    <div key={chat.id} className={`chat-bubble ${chat.sender === 'You' ? 'mine' : ''}`}>
                        <strong>{chat.sender}</strong>
                        <p>{chat.message}</p>
                    </div>
                ))}
            </div>
            <form onSubmit={sendMessage} className="chat-form">
                <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write a message" required />
                <button type="submit">Send</button>
            </form>
        </div>
    )
}

export default Chat
