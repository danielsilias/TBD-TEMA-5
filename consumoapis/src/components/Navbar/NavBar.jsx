import React from 'react'

const NavBar = ({ showGallery = true, onToggleGallery = () => {} }) => {
  const barStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 20px',
    background: 'linear-gradient(90deg, #2b0036 0%, #4B0082 50%, #12021a 100%)',
    color: '#fff',
    borderRadius: '10px',
    boxShadow: '0 8px 30px rgba(75,0,130,0.18)',
    margin: '18px auto',
    maxWidth: '1000px',
  }

  const brandStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontWeight: 700,
    color: '#FFB86B',
    textDecoration: 'none'
  }

  const navLinks = {
    display: 'flex',
    gap: '14px',
    alignItems: 'center'
  }

  const buttonStyle = {
    background: 'transparent',
    border: '1px solid rgba(255,184,107,0.6)',
    color: '#FFB86B',
    padding: '8px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 700,
    boxShadow: '0 6px 18px rgba(255,184,107,0.08)'
  }

  return (
    <header style={barStyle}>
      <a href="#" style={brandStyle}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#4B0082" />
          <circle cx="12" cy="9" r="3" fill="#FFB86B" />
        </svg>
        DANIEL SILIAS
      </a>

      <nav style={navLinks}>
        <a href="#" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>Inicio</a>
        <a href="#" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>Proyecto REACT</a>
        <a href="#" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}></a>
        <button
          onClick={onToggleGallery}
          style={buttonStyle}
          aria-pressed={!showGallery}
          title={showGallery ? 'Ocultar usuarios' : 'Mostrar usuarios'}
        >
          {showGallery ? 'Ocultar usuarios' : 'Mostrar usuarios'}
        </button>
      </nav>
    </header>
  )
}

export default NavBar