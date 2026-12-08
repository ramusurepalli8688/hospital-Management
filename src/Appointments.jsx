import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from './useFetch.jsx'
import { API, useStore, today, nowTime, dayName, makeSlots } from './storage.js'

const empty = { patientId: '', doctorId: '', date: '', time: '', reason: '' }

function Appointments() {
    const patients = useFetch(`${API}/patients`)
    const doctors = useFetch(`${API}/doctors`)
    const { items: timings } = useStore('hms_timings')
    const { items, add, update, remove } = useStore('hms_appointments')
    const [form, setForm] = useState(empty)

    // changing patient, doctor or date clears the chosen time
    function handleChange(e) {
        const { name, value } = e.target
        const resetTime = ['patientId', 'doctorId', 'date'].includes(name)
        setForm({ ...form, [name]: value, ...(resetTime ? { time: '' } : {}) })
    }

    const timing = timings.find((t) => t.doctorId === form.doctorId)
    const visiting = timing && form.date && timing.days.includes(dayName(form.date))

    // free slots: not in the past, not already taken by this doctor or this patient
    const freeSlots = visiting
        ? makeSlots(timing.start, timing.end, timing.length).filter((slot) => {
            if (form.date === today() && slot <= nowTime()) return false
            return !items.some((a) =>
                a.status !== 'Cancelled' && a.date === form.date && a.time === slot &&
                (a.doctorId === form.doctorId || a.patientId === form.patientId))
        })
        : []

    function handleSubmit(e) {
        e.preventDefault()
        if (!freeSlots.includes(form.time)) return alert('Please select a free time slot')
        const patient = patients.data.find((p) => String(p.id) === form.patientId)
        const doctor = doctors.data.find((d) => String(d.id) === form.doctorId)
        add({ ...form, patientName: patient.name, doctorName: doctor.name, status: 'Booked' })
        setForm(empty)
        alert('Appointment booked')
    }

    if (patients.load || doctors.load) return <h1>loading.....</h1>
    if (patients.error || doctors.error) return <h1>error in loading data</h1>

    const sorted = [...items].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))

    return (
        <>
            <h1>Book Appointment</h1>
            <form onSubmit={handleSubmit}>
                <select name="patientId" value={form.patientId} onChange={handleChange} required>
                    <option value="">select patient</option>
                    {patients.data.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
                <select name="doctorId" value={form.doctorId} onChange={handleChange} required>
                    <option value="">select doctor</option>
                    {doctors.data.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <input type="date" name="date" min={today()} value={form.date} onChange={handleChange} required />
                <select name="time" value={form.time} onChange={handleChange} required>
                    <option value="">select time</option>
                    {freeSlots.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <input type="text" name="reason" placeholder="reason for visit" value={form.reason} onChange={handleChange} />
                <button>Book</button>
            </form>

            {form.doctorId && !timing && <p>No timings for this doctor. <Link to="/Timings">Add timings</Link></p>}
            {timing && <p>Visits on {timing.days.join(', ')}, {timing.start} - {timing.end}</p>}
            {visiting && freeSlots.length === 0 && <p>No free slots on this date</p>}
            {timing && form.date && !visiting && <p>Doctor does not visit on {dayName(form.date)}</p>}

            <h2>All Appointments</h2>
            <div id="card">
                {sorted.length === 0 ? <p>no appointments</p> : sorted.map((a) => (
                    <div key={a.id}>
                        <h3>{a.date} at {a.time}</h3>
                        <p>Patient: {a.patientName}</p>
                        <p>Doctor: {a.doctorName}</p>
                        <p>Reason: {a.reason || '-'}</p>
                        <p>Status: {a.status}</p>
                        {a.status === 'Booked' && (
                            <>
                                <button onClick={() => update(a.id, { status: 'Completed' })}>Completed</button>
                                <button onClick={() => update(a.id, { status: 'Cancelled' })}>Cancel</button>
                            </>
                        )}
                        <button onClick={() => remove(a.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}
export default Appointments
