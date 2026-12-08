import React, { useState } from 'react'
import useFetch from './useFetch.jsx'
import { API, useStore, today } from './storage.js'

const empty = { patientId: '', doctorId: '', date: today(), title: '', diagnosis: '', prescription: '' }

function Reports() {
    const patients = useFetch(`${API}/patients`)
    const doctors = useFetch(`${API}/doctors`)
    const { items, add, update, remove } = useStore('hms_reports')
    const [form, setForm] = useState(empty)
    const [editId, setEditId] = useState(null)
    const [filter, setFilter] = useState('')

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    function reset() {
        setForm(empty)
        setEditId(null)
    }

    function handleSubmit(e) {
        e.preventDefault()
        const patient = patients.data.find((p) => String(p.id) === form.patientId)
        const doctor = doctors.data.find((d) => String(d.id) === form.doctorId)
        const record = {
            ...form,
            patientName: patient?.name || form.patientName,
            doctorName: doctor?.name || form.doctorName,
        }
        if (editId) update(editId, record)
        else add(record)
        reset()
    }

    if (patients.load || doctors.load) return <h1>loading.....</h1>
    if (patients.error || doctors.error) return <h1>error in loading data</h1>

    const shown = items.filter((r) => !filter || r.patientId === filter)

    return (
        <>
            <h1>Patient Reports</h1>
            <form onSubmit={handleSubmit}>
                <select name="patientId" value={form.patientId} onChange={handleChange} required>
                    <option value="">select patient</option>
                    {patients.data.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
                <select name="doctorId" value={form.doctorId} onChange={handleChange} required>
                    <option value="">select doctor</option>
                    {doctors.data.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <input type="date" name="date" max={today()} value={form.date} onChange={handleChange} required />
                <input type="text" name="title" placeholder="report title (blood test)" value={form.title} onChange={handleChange} required />
                <textarea name="diagnosis" placeholder="diagnosis / result" value={form.diagnosis} onChange={handleChange} required />
                <textarea name="prescription" placeholder="prescription" value={form.prescription} onChange={handleChange} />
                <button>{editId ? 'Update Report' : 'Add Report'}</button>
                {editId && <button type="button" onClick={reset}>Cancel</button>}
            </form>

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="">all patients</option>
                {patients.data.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>

            <div id="card">
                {shown.length === 0 ? <p>no reports</p> : shown.map((r) => (
                    <div key={r.id}>
                        <h3>{r.title}</h3>
                        <p>Date: {r.date}</p>
                        <p>Patient: {r.patientName}</p>
                        <p>Doctor: {r.doctorName}</p>
                        <p>Diagnosis: {r.diagnosis}</p>
                        <p>Prescription: {r.prescription || '-'}</p>
                        <button onClick={() => { setForm({ ...r }); setEditId(r.id) }}>Edit</button>
                        <button onClick={() => remove(r.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}
export default Reports
