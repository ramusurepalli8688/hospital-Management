import React from 'react'
import { useParams } from 'react-router-dom'
import useFetch from './useFetch.jsx'
import { API, useStore } from './storage.js'

function SingleDoctor() {
    const { id } = useParams()
    const { data, load, error } = useFetch(`${API}/doctors/${id}`)
    const { items: timings } = useStore('hms_timings')
    const timing = timings.find((t) => t.doctorId === id)

    if (load) return <h1>loading.....</h1>
    if (error) return <h1>error in loading doctor</h1>

    return (
        <>
            <h1>Doctor complete info</h1>
            <h2>Name: {data.name}</h2>
            <h3>Age: {data.age}</h3>
            <h3>Specialization: {data.specialization}</h3>
            <h3>Salary: {data.salary}</h3>
            <h3>Visit timings: {timing ? `${timing.days.join(', ')}, ${timing.start} - ${timing.end}` : 'not added'}</h3>
        </>
    )
}
export default SingleDoctor
