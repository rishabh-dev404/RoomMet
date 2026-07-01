import React from 'react';

const Sidebar = () => {
    return (
        <aside style={{ background: '#f8f9fa', padding: '2rem', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginBottom: '1rem' }}>Quick Access</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                <li><a href="#services" style={{ color: '#0d6efd', textDecoration: 'none' }}>Our Services</a></li>
                <li><a href="#about" style={{ color: '#0d6efd', textDecoration: 'none' }}>About Us</a></li>
                <li><a href="#contact" style={{ color: '#0d6efd', textDecoration: 'none' }}>Contact</a></li>
            </ul>
        </aside>
    );
};

export default Sidebar;
