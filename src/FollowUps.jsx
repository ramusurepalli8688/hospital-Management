import React, { useState } from 'react'
import useFetch from './useFetch.jsx'
import { API, useStore, today } from './storage.js'

const empty = { patientId: '', doctorId: '', date: '', notes: '' }

function FollowUps() {
    const patients = useFetch(`${API}/patients`)
    const doctors = useFetch(`${API}/doctors`)
    const { items, add, update, remove } = useStore('hms_followups')
    const [form, setForm] = useState(empty)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    function handleSubmit(e) {
        e.preventDefault()
        const patient = patients.data.find((p) => String(p.id) === form.patientId)
        const doctor = doctors.data.find((d) => String(d.id) === form.doctorId)
        add({ ...form, patientName: patient.name, doctorName: doctor.name, done: false })
        setForm(empty)
    }

    function status(f) {
        if (f.done) return 'Done'
        if (f.date < today()) return 'Overdue'
        if (f.date === today()) return 'Due today'
        return 'Upcoming'
    }

    if (patients.load || doctors.load) return <h1>loading.....</h1>
    if (patients.error || doctors.error) return <h1>error in loading data</h1>

    const sorted = [...items].sort((a, b) => a.date.localeCompare(b.date))

    return (
        <>
            <h1>Patient Follow Ups</h1>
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
                <input type="text" name="notes" placeholder="follow up notes" value={form.notes} onChange={handleChange} required />
                <button>Add Follow Up</button>
            </form>

            <div id="card">
                {sorted.length === 0 ? <p>no follow ups</p> : sorted.map((f) => (
                    <div key={f.id} className={status(f) === 'Overdue' ? 'overdue' : ''}>
                        <h3>{f.date} ({status(f)})</h3>
                        <p>Patient: {f.patientName}</p>
                        <p>Doctor: {f.doctorName}</p>
                        <p>Notes: {f.notes}</p>
                        {!f.done && <button onClick={() => update(f.id, { done: true })}>Mark Done</button>}
                        <button onClick={() => remove(f.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}
export default FollowUps
