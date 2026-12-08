import React from 'react'
import { useParams } from 'react-router-dom'
import useFetch from './useFetch.jsx'
import { API, useStore } from './storage.js'

function SinglePatient() {
    const { id } = useParams()
    const { data, load, error } = useFetch(`${API}/patients/${id}`)
    const { items: appointments } = useStore('hms_appointments')
    const { items: reports } = useStore('hms_reports')
    const { items: followUps } = useStore('hms_followups')
    const mine = (list) => list.filter((x) => x.patientId === id)

    if (load) return <h1>loading.....</h1>
    if (error) return <h1>error in loading patient</h1>

    return (
        <>
            <h1>Patient complete info</h1>
            <h2>Name: {data.name}</h2>
            <h3>Age: {data.age}</h3>
            <h4>Doctor Name: {data.doctor?.name}</h4>

            <h2>Appointments</h2>
            <ul>{mine(appointments).map((a) => <li key={a.id}>{a.date} {a.time} - {a.doctorName} ({a.status})</li>)}</ul>

            <h2>Reports</h2>
            <ul>{mine(reports).map((r) => <li key={r.id}>{r.date} - {r.title}: {r.diagnosis}</li>)}</ul>

            <h2>Follow Ups</h2>
            <ul>{mine(followUps).map((f) => <li key={f.id}>{f.date} - {f.notes} ({f.done ? 'Done' : 'Pending'})</li>)}</ul>
        </>
    )
}
export default SinglePatient
