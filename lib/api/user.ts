'use server'
import { protectMutation } from "../actions/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000

export const updateUserRole = async(userId: string, role: 'customer' | 'owner' | 'admin') => {
    const api = `${BASE_URL}/users/${userId}/role`
    const res = await protectMutation(api, 'PATCH', {role});
    return res.json()
}