import React, { useState } from 'react'
import useFetch from './useFetch.jsx'
import { API, DAYS, useStore } from './storage.js'

const empty = { doctorId: '', days: [], start: '10:00', end: '13:00', length: '30' }

function Timings() {
    const { data: doctors, load, error } = useFetch(`${API}/doctors`)
    const { items, add, update, remove } = useStore('hms_timings')
    const [form, setForm] = useState(empty)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    function selectDoctor(e) {
        const doctorId = e.target.value
        const saved = items.find((t) => t.doctorId === doctorId)
        setForm(saved ? { ...saved } : { ...empty, doctorId })
    }

    function toggleDay(day) {
        const days = form.days.includes(day) ? form.days.filter((d) => d !== day) : [...form.days, day]
        setForm({ ...form, days })
    }

    function handleSubmit(e) {
        e.preventDefault()
        if (form.days.length === 0) return alert('Select at least one day')
        if (form.start >= form.end) return alert('End time must be after start time')

        const doctor = doctors.find((d) => String(d.id) === form.doctorId)
        const record = {
            doctorId: form.doctorId, doctorName: doctor.name,
            days: form.days, start: form.start, end: form.end, length: form.length,
        }
        const saved = items.find((t) => t.doctorId === form.doctorId)
        if (saved) update(saved.id, record)
        else add(record)
        setForm(empty)
    }

    if (load) return <h1>loading doctors.....</h1>
    if (error) return <h1>error in loading doctors</h1>

    return (
        <>
            <h1>Doctor Visit Timings</h1>
            <form onSubmit={handleSubmit}>
                <select value={form.doctorId} onChange={selectDoctor} required>
                    <option value="">select doctor</option>
                    {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <span>
                    {DAYS.map((day) => (
                        <label key={day}>
                            <input type="checkbox" checked={form.days.includes(day)} onChange={() => toggleDay(day)} />{day}
                        </label>
                    ))}
                </span>
                <label>From <input type="time" name="start" value={form.start} onChange={handleChange} required /></label>
                <label>To <input type="time" name="end" value={form.end} onChange={handleChange} required /></label>
                <select name="length" value={form.length} onChange={handleChange}>
                    <option value="15">15 min slots</option>
                    <option value="30">30 min slots</option>
                    <option value="60">60 min slots</option>
                </select>
                <button>Save Timing</button>
            </form>

            <div id="card">
                {items.length === 0 ? <p>no timings added</p> : items.map((t) => (
                    <div key={t.id}>
                        <h3>{t.doctorName}</h3>
                        <p>Days: {t.days.join(', ')}</p>
                        <p>Time: {t.start} - {t.end} ({t.length} min)</p>
                        <button onClick={() => setForm({ ...t })}>Edit</button>
                        <button onClick={() => remove(t.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}
export default Timings
