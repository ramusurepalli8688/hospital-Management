import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
    const [username, setUsername] = useState('')
    const navigate = useNavigate()

    function handleSubmit(e) {
        e.preventDefault()
        if (!username.trim()) return alert('enter username')
        localStorage.setItem('hmsuser', username.trim())
        alert('logged in successfully')
        navigate('/')
    }
    return (
        <>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="enter username" value={username} name="username" onChange={(e) => setUsername(e.target.value)} />
                <button>log in</button>
            </form>
        </>
    )
}
export default Login
