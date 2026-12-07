'use server'
import { protectMutation } from "./core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000

export const verifyStripePayment = async (sessionId: string) => {
  const api = `${BASE_URL}/payments/verify`
  const res = await protectMutation(api, "POST", {sessionId})

  return res.json()
}
