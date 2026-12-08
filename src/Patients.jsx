import React from 'react'
import { Link } from 'react-router-dom'
import useFetch from './useFetch.jsx'
import { API } from './storage.js'

function Patients() {
    const { data, load, error } = useFetch(`${API}/patients`)
    if (load) return <h1>patients data is loading.....</h1>
    if (error) return <h1>error in patients</h1>
    return (
        <>
            <h1>Patients Information</h1>
            <div id="card">
                {data.length === 0 ? <p>Patients not available</p> : data.map((v) => (
                    <div key={v.id}>
                        <h2>patient name: <Link to={`/patients/${v.id}`}>{v.name}</Link></h2>
                        <h3>patient disease: {v.disease}</h3>
                        <h4>patient gender: {v.gender}</h4>
                    </div>
                ))}
            </div>
        </>
    )
}
export default Patients
