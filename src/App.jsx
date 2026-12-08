import React from "react"
import Home from "./Home.jsx"
import Doctors from "./Doctors.jsx"
import Patients from "./Patients.jsx"
import Login from "./Login.jsx"
import Navbar from "./Navbar.jsx"
import NotFound from "./NotFound.jsx"
import SinglePatient from "./SinglePatient.jsx"
import SingleDoctor from "./SingleDoctor.jsx"
import Appointments from "./Appointments.jsx"
import Timings from "./Timings.jsx"
import Reports from "./Reports.jsx"
import FollowUps from "./FollowUps.jsx"
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './hospital.css'

function App() {
  return (
    <BrowserRouter>
      <div className="layout">
      <Navbar />
      <main className="content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Doctors" element={<Doctors />} />
        <Route path="/Patients" element={<Patients />} />
        <Route path="/patients/:id" element={<SinglePatient />} />
        <Route path="/doctors/:id" element={<SingleDoctor />} />
        <Route path="/Appointments" element={<Appointments />} />
        <Route path="/Timings" element={<Timings />} />
        <Route path="/Reports" element={<Reports />} />
        <Route path="/FollowUps" element={<FollowUps />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </main>
      </div>
    </BrowserRouter>
  )
}
export default App