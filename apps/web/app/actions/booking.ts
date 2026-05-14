"use server";

import { redirect } from "next/navigation";

export async function createBooking(formData: { eventId: string; email: string; quantity: number }) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
  
  try {
    const res = await fetch(`${apiUrl}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId: formData.eventId,
        userEmail: formData.email,
        quantity: formData.quantity,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return { error: data.error || "Booking failed" };
    }

    return { success: true, id: data.id };
  } catch (error) {
    return { error: "An unexpected error occurred. Please try again." };
  }
}
