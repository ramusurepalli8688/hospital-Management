import React, { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { API } from './storage.js'

const empty = { name: "", salary: "", gender: "", age: "", specialization: "" }

function Doctors() {
    const [doctors, setDoctors] = useState([])
    const [search, setSearch] = useState('')
    const [formdata, setFormData] = useState(empty)
    const [editId, setEditId] = useState(null)

    function handleChange(e) {
        setFormData({ ...formdata, [e.target.name]: e.target.value })
    }

    async function getData() {
        try {
            const res = await axios.get(`${API}/doctors`)
            setDoctors(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        try {
            if (editId) await axios.put(`${API}/doctors/${editId}`, formdata)
            else await axios.post(`${API}/doctors`, formdata)
            setEditId(null)
            setFormData(empty)
            getData()
        } catch (error) {
            console.log(error)
            alert('could not save doctor')
        }
    }

    function handleEdit(doctor) {
        setFormData({
            name: doctor.name ?? "",
            age: doctor.age ?? "",
            gender: doctor.gender ?? "",
            salary: doctor.salary ?? "",
            specialization: doctor.specialization ?? "",
        })
        setEditId(doctor.id)
    }

    async function handleDelete(id) {
        try {
            await axios.delete(`${API}/doctors/${id}`)
            getData()
        } catch (error) {
            console.log(error)
            alert('could not delete doctor')
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const filteredDoctors = useMemo(
        () => doctors.filter((d) => (d.name || "").toLowerCase().includes(search.toLowerCase())),
        [doctors, search]
    )

    return (
        <>
            <form onSubmit={handleSubmit}>
                {Object.keys(empty).map((field) => (
                    <input key={field} type="text" placeholder={`enter ${field}`} name={field}
                        value={formdata[field]} onChange={handleChange} required={field === 'name'} />
                ))}
                <button>{editId ? 'Update Doctor' : 'Add Doctor'}</button>
            </form>
            <br />
            <input type="text" placeholder="search doctor name" value={search} onChange={(e) => setSearch(e.target.value)} />
            <h1>Doctors</h1>
            <div id="card">
                {filteredDoctors.length === 0 ? <p>no doctors found</p> : filteredDoctors.map((v) => (
                    <div key={v.id}>
                        <h2>doctor name: <Link to={`/doctors/${v.id}`}>{v.name}</Link></h2>
                        <h3>doctor salary: {v.salary}</h3>
                        <h4>doctor gender: {v.gender}</h4>
                        <button onClick={() => handleDelete(v.id)}>Delete Doctor</button>
                        <button onClick={() => handleEdit(v)}>Edit Doctor</button>
                    </div>
                ))}
            </div>
        </>
    )
}
export default Doctors
