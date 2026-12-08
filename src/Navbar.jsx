import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const links = [
    ['/', '🏠', 'Dashboard'], ['/Appointments', '📅', 'Appointments'], ['/Doctors', '🩺', 'Doctors'],
    ['/Patients', '🧑', 'Patients'], ['/Timings', '🕒', 'Visit Timings'], ['/Reports', '📋', 'Reports'],
    ['/FollowUps', '🔔', 'Follow Ups'],
]

function Navbar() {
    const user = localStorage.getItem('hmsuser')
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    function handleLogout() {
        localStorage.removeItem('hmsuser')
        navigate('/Login')
    }
    return (
        <aside className="sidebar">
            <div className="sidebar-top">
                <Link className="brand" to="/">🏥 CityCare</Link>
                <button type="button" className="menu-btn" aria-label="menu" onClick={() => setOpen(!open)}>☰</button>
            </div>
            <nav className={`side-links ${open ? 'open' : ''}`}>
                {links.map(([to, icon, label]) => (
                    <NavLink key={to} to={to} end={to === '/'} className="side-link" onClick={() => setOpen(false)}>
                        <span>{icon}</span>{label}
                    </NavLink>
                ))}
                {user
                    ? <button type="button" className="side-link logout" onClick={handleLogout}><span>🚪</span>Logout ({user})</button>
                    : <NavLink to="/Login" className="side-link logout"><span>🔑</span>Login</NavLink>}
            </nav>
        </aside>
    )
}
export default Navbar