import { useState } from 'react'

export const API = 'https://doc-back.onrender.com'
export const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function read(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || []
    } catch {
        return []
    }
}

// A list of records saved in the browser (localStorage)
export function useStore(key) {
    const [items, setItems] = useState(() => read(key))

    function save(next) {
        localStorage.setItem(key, JSON.stringify(next))
        setItems(next)
    }
    const add = (item) => save([...items, { ...item, id: Date.now().toString() }])
    const update = (id, changes) => save(items.map((i) => (i.id === id ? { ...i, ...changes } : i)))
    const remove = (id) => save(items.filter((i) => i.id !== id))

    return { items, add, update, remove }
}

const pad = (n) => String(n).padStart(2, '0')

// Local date as YYYY-MM-DD (toISOString would give the UTC date)
export function today() {
    const d = new Date()
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function nowTime() {
    const d = new Date()
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function dayName(date) {
    return DAYS[new Date(`${date}T00:00:00`).getDay()]
}

export function makeSlots(start, end, length) {
    const toMin = (t) => Number(t.split(':')[0]) * 60 + Number(t.split(':')[1])
    const slots = []
    for (let m = toMin(start); m + Number(length) <= toMin(end); m += Number(length)) {
        slots.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`)
    }
    return slots
}
