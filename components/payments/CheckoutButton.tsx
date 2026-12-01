"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

type CheckoutButtonProps = {
  bookingId: string
}

export default function CheckoutButton({ bookingId }: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    try {
      setLoading(true)

      const response = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId }),
      })

      const data = await response.json()

      if (!response.ok) {
        toast.error(data.message || "Payment failed")
        setLoading(false)
        return
      }

      // Stripe-এ যাওয়ার সময় Button loading অবস্থায় থাকবে
      window.location.href = data.url
    } catch (error) {
      console.error(error)
      toast.error("Something went wrong")
      setLoading(false)
    }
  }

  return (
    <Button onClick={handleCheckout} disabled={loading} className="w-full">
      {loading ? "Processing..." : "Proceed to Payment"}
    </Button>
  )
}