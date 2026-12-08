import React from "react"
import { Link } from 'react-router-dom'
import { useStore, today } from './storage.js'

function Home() {
    const { items: appointments } = useStore('hms_appointments')
    const { items: followUps } = useStore('hms_followups')
    const { items: reports } = useStore('hms_reports')
    const { items: timings } = useStore('hms_timings')
    const user = localStorage.getItem('hmsuser')

    const todays = appointments
        .filter((a) => a.date === today() && a.status === 'Booked')
        .sort((a, b) => a.time.localeCompare(b.time))
    const due = followUps.filter((f) => !f.done && f.date <= today())

    const tiles = [
        { label: "Today's appointments", value: todays.length, icon: '📅', color: 'teal', to: '/Appointments' },
        { label: 'Follow ups due', value: due.length, icon: '🔔', color: 'coral', to: '/FollowUps' },
        { label: 'Patient reports', value: reports.length, icon: '📋', color: 'violet', to: '/Reports' },
        { label: 'Doctors with timings', value: timings.length, icon: '🕒', color: 'amber', to: '/Timings' },
    ]
    const actions = [
        ['/Appointments', 'Book appointment'], ['/Reports', 'Add report'],
        ['/FollowUps', 'Add follow up'], ['/Timings', 'Set doctor timings'],
    ]

    return (
        <>
            <header className="welcome">
                <div>
                    <h1>Welcome{user ? `, ${user}` : ''} 👋</h1>
                    <p>{new Date().toDateString()} · Hospital Management System</p>
                </div>
                <Link to="/Appointments" className="btn btn-primary">+ New Appointment</Link>
            </header>

            <div className="tiles">
                {tiles.map((t) => (
                    <Link key={t.label} to={t.to} className={`tile ${t.color}`}>
                        <span className="tile-icon">{t.icon}</span>
                        <strong>{t.value}</strong>
                        <span>{t.label}</span>
                    </Link>
                ))}
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <section className="panel">
                        <h5>Today's schedule</h5>
                        {todays.length === 0
                            ? <p className="empty">No appointments booked for today.</p>
                            : todays.map((a) => (
                                <div className="line" key={a.id}>
                                    <b>{a.time}</b>
                                    <span>{a.patientName}</span>
                                    <span className="muted">{a.doctorName}</span>
                                </div>
                            ))}
                    </section>
                    <section className="panel">
                        <h5>Follow ups due</h5>
                        {due.length === 0
                            ? <p className="empty">Nothing pending.</p>
                            : due.map((f) => (
                                <div className="line" key={f.id}>
                                    <b>{f.date}</b>
                                    <span>{f.patientName}</span>
                                    <span className="muted">{f.notes}</span>
                                </div>
                            ))}
                    </section>
                </div>
                <div className="col-lg-4">
                    <section className="panel">
                        <h5>Quick actions</h5>
                        {actions.map(([to, label]) => (
                            <Link key={label} to={to} className="action">{label}<span>→</span></Link>
                        ))}
                    </section>
                </div>
            </div>
        </>
    )
}
export default Home