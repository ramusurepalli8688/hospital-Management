import { useState, useEffect } from "react"
import axios from 'axios'

function useFetch(url) {
    const [data, setData] = useState([])
    const [error, setError] = useState(null)
    const [load, setLoad] = useState(true)

    useEffect(() => {
        async function getData() {
            setLoad(true)
            setError(null)
            try {
                const res = await axios.get(url)
                setData(res.data)
            } catch {
                setError(true)
            } finally {
                setLoad(false)
            }
        }
        getData()
    }, [url])

    return { data, load, error }
}
export default useFetch
