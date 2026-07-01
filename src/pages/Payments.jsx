import React, { useState } from 'react'

const Payments = ({ user, payments, renters, ownerPayments, payNow, paymentForm, setPaymentForm, addPayment }) => {
    const [selectedInvoice, setSelectedInvoice] = useState(null)
    const reminderMessages = [
        '💸 Paisa yaad hai?\n\n> Rent bhi yaad hai na? 😜 Aaj payment kar do, warna owner ko bhi yaad aa jayega.',
        '🏠 Ghar toh mast hai...\n\n> Bas rent bhi mast time par bhar do! 😅',
        '👀 Hum dekh rahe hain...\n\n> Aapka rent abhi tak pending hai. Wallet ko thoda exercise kara do. 💳😂',
        '☕ Chai ho gayi?\n\n> Ab rent bhi pay kar do. Priority set karna zaroori hai! 😄',
        '😎 Hero mat bano...\n\n> Rent time par bharo, warna due date villain ban jayegi. 🎬',
        '📱 Netflix baad mein...\n\n> Pehle rent payment, phir binge watching! 🍿😂',
        '💰 Wallet se bolo...\n\n> "Bhai, bahar aa ja!" 😅 Rent due ho gaya hai.',
        '🚪 Ghar khush rahega...\n\n> Jab rent time par aayega. 😄 Chalo payment karte hain!',
        '🫣 Ignore mat karo...\n\n> Hum notification hain, ex nahi... baar-baar aa jayenge. 😂',
        '🎯 Mission of the Day\n\n> Rent Pay ✔️\n> Tension Free ✔️\n> Owner Happy ✔️'
    ]

    const getReminder = (payment) => {
        if (!payment.dueDate || payment.status !== 'Pending') return null
        const due = new Date(payment.dueDate)
        const today = new Date()
        const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24))
        if (diff <= 5 && diff >= 0) {
            return reminderMessages[payment.id % reminderMessages.length]
        }
        return null
    }

    const displayPayments = user?.role === 'Renter'
        ? payments.filter(p => p.renter === (renters.find(r => r.id === user.renterId)?.name))
        : user?.role === 'Owner'
            ? ownerPayments
            : payments

    const reminders = displayPayments
        .map((payment) => ({ payment, message: getReminder(payment) }))
        .filter(({ message }) => message)

    const invoicePayments = displayPayments.filter((payment) => payment.status === 'Paid')

    return (
        <section className="panel-grid">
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

            {reminders.length > 0 && (
                <div className="card reminder-card">
                    <h3>Rent Reminder</h3>
                    {reminders.map(({ payment, message }) => (
                        <div key={payment.id} className="reminder-item">
                            <p>{message.split('\n').map((line, index) => <span key={index}>{line}<br /></span>)}</p>
                            <p className="muted">Due in {Math.ceil((new Date(payment.dueDate) - new Date()) / (1000 * 60 * 60 * 24))} days for {payment.renter}.</p>
                        </div>
                    ))}
                </div>
            )}

            <div className="card">
                <h3>Payment Summary</h3>
                <p className="muted">Total collected this month</p>
                <h2>₹{ownerPayments.reduce((sum, item) => sum + item.amount, 0).toLocaleString('en-IN')}</h2>
            </div>
            <div className="card">
                <h3>Payments</h3>
                <div className="stack">
                    {displayPayments.length === 0 ? (
                        <p className="muted">No payments recorded.</p>
                    ) : (
                        displayPayments.map((payment) => (
                            <div key={payment.id} className="list-item">
                                <div>
                                    <strong>{payment.renter}</strong>
                                    <p>{payment.month}</p>
                                    {payment.startDate && <p className="muted">Start: {new Date(payment.startDate).toLocaleDateString('en-IN')}</p>}
                                    {payment.dueDate && <p className="muted">Due: {new Date(payment.dueDate).toLocaleDateString('en-IN')}</p>}
                                </div>
                                <div className="text-right">
                                    <strong>₹{payment.amount.toLocaleString('en-IN')}</strong>
                                    <p>{payment.status}</p>
                                    {user?.role === 'Renter' && payment.status !== 'Paid' && (
                                        <button onClick={() => payNow(payment.id)}>Pay Now</button>
                                    )}
                                    {payment.status === 'Paid' && (
                                        <button className="secondary" onClick={() => setSelectedInvoice(payment)}>View Invoice</button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            {selectedInvoice && (
                <div className="card invoice-card">
                    <h3>Invoice for {selectedInvoice.month}</h3>
                    <div className="stack">
                        <p><strong>Renter:</strong> {selectedInvoice.renter}</p>
                        <p><strong>Amount:</strong> ₹{selectedInvoice.amount.toLocaleString('en-IN')}</p>
                        <p><strong>Start Date:</strong> {new Date(selectedInvoice.startDate).toLocaleDateString('en-IN')}</p>
                        <p><strong>Due Date:</strong> {new Date(selectedInvoice.dueDate).toLocaleDateString('en-IN')}</p>
                        <p><strong>Status:</strong> {selectedInvoice.status}</p>
                        <p><strong>Month:</strong> {selectedInvoice.month}</p>
                        <button onClick={() => setSelectedInvoice(null)}>Close Invoice</button>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Payments
