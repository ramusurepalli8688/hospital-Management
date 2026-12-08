import React from "react"
import {Link,useNavigate} from 'react-router-dom'
function NotFound(){
    const navigate=useNavigate()
    return(
        <div>
            <h1>Page not found 404 error</h1>
            <button onClick={()=>navigate('/')}>Home Page</button>
        </div>
    )
}
export default NotFound