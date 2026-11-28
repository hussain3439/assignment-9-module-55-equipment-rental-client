import { Equipment } from "@/app/types/type"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000 

export const createBookings = async(data: Equipment) => {
    const res = await fetch(`${BASE_URL}/bookings`, {
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify(data)
    })
    return res.json()
}