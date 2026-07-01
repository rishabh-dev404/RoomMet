const API_BASE_URL = '/api'

const getToken = () => localStorage.getItem('token')

const request = async (url, options = {}) => {
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
    }
    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers,
    })
    if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'API request failed')
    }
    return response.json()
}

export default {
    login: async (credentials) => request('/auth/login/', {
        method: 'POST',
        body: JSON.stringify(credentials),
    }),

    logout: async () => request('/auth/logout/', {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
    }),

    getHostels: async () => request('/hostels/', {
        headers: { Authorization: `Token ${getToken()}` },
    }),

    createHostel: async (data) => request('/hostels/', {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
        body: JSON.stringify(data),
    }),

    deleteHostel: async (hostelId) => request(`/hostels/${hostelId}/delete/`, {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
    }),

    getRooms: async () => request('/rooms/', {
        headers: { Authorization: `Token ${getToken()}` },
    }),

    createRoom: async (data) => request('/rooms/', {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
        body: JSON.stringify(data),
    }),

    getRenters: async () => request('/renters/', {
        headers: { Authorization: `Token ${getToken()}` },
    }),

    createRenter: async (data) => request('/renters/', {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
        body: JSON.stringify(data),
    }),

    deleteRenter: async (renterId) => request(`/renters/${renterId}/delete/`, {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
    }),

    updateRenterInfo: async (renterId, data) => request(`/renters/${renterId}/update/`, {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
        body: JSON.stringify(data),
    }),

    getPayments: async () => request('/payments/', {
        headers: { Authorization: `Token ${getToken()}` },
    }),

    payPayment: async (paymentId) => request(`/payments/${paymentId}/pay/`, {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
    }),

    getComplaints: async () => request('/complaints/', {
        headers: { Authorization: `Token ${getToken()}` },
    }),

    createComplaint: async (data) => request('/complaints/', {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
        body: JSON.stringify(data),
    }),

    getNotices: async () => request('/notices/', {
        headers: { Authorization: `Token ${getToken()}` },
    }),

    createNotice: async (data) => request('/notices/', {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
        body: JSON.stringify(data),
    }),

    getMessages: async () => request('/chats/', {
        headers: { Authorization: `Token ${getToken()}` },
    }),

    sendMessage: async (data) => request('/chats/', {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
        body: JSON.stringify(data),
    }),

    signup: async (data) => request('/auth/signup/', {
        method: 'POST',
        body: JSON.stringify(data),
    }),

    createPayment: async (data) => request('/payments/', {
        method: 'POST',
        headers: { Authorization: `Token ${getToken()}` },
        body: JSON.stringify(data),
    }),

    getReports: async () => request('/reports/', {
        headers: { Authorization: `Token ${getToken()}` },
    }),
}
