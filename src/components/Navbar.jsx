import React from 'react';

const Navbar = () => {
    return (
        <nav style={{ background: '#0d6efd', color: 'white', padding: '1rem 2rem', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <div style={{ maxWidth: '1140px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 700 }}>Prema Pathology</div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <a href="#services" style={{ color: 'white', textDecoration: 'none' }}>Services</a>
                    <a href="#about" style={{ color: 'white', textDecoration: 'none' }}>About</a>
                    <a href="#contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
