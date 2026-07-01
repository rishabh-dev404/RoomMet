import React from 'react';

const Hero = () => {
    return (
        <section style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '80px 0', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '100%', maxWidth: '1140px', margin: '0 auto', padding: '0 15px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', margin: '0 -15px' }}>
                    <div style={{ flex: '0 0 50%', maxWidth: '50%', padding: '0 15px' }}>
                        <h1 style={{ fontSize: '3.5rem', lineHeight: 1.2, fontWeight: 700, marginBottom: '1.5rem' }}>
                            Welcome to Prema Pathology Laboratory
                        </h1>
                        <p style={{ fontSize: '1.25rem', opacity: 0.9, marginBottom: '1.5rem' }}>
                            Providing accurate and reliable diagnostic services with state-of-the-art technology and experienced professionals.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <a href="#services" style={{ background: 'white', color: '#212529', borderRadius: '10px', fontWeight: 600, padding: '15px 30px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
                                <i className="fas fa-flask" style={{ marginRight: '0.5rem' }} />Our Services
                            </a>
                            <a href="#contact" style={{ background: 'transparent', color: 'white', border: '1px solid white', borderRadius: '10px', fontWeight: 600, padding: '15px 30px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
                                <i className="fas fa-phone" style={{ marginRight: '0.5rem' }} />Contact Us
                            </a>
                        </div>
                    </div>
                    <div style={{ flex: '0 0 50%', maxWidth: '50%', padding: '0 15px', textAlign: 'center' }}>
                        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '20px', padding: '40px', backdropFilter: 'blur(10px)' }}>
                            <i className="fas fa-microscope" style={{ fontSize: '8rem', opacity: 0.8 }} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
