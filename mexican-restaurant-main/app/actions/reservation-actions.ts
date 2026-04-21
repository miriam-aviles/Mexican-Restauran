"use server"

import { createServerSupabaseClient } from "@/lib/supabase"
import nodemailer from "nodemailer"
import { z } from "zod"

// Form validation schema
const reservationSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  partySize: z.string().min(1, "Party size is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  specialRequests: z.string().optional(),
})

export async function submitReservation(formData: FormData) {
  try {
    // Validate form data
    const validatedData = reservationSchema.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      partySize: formData.get("party-size"),
      date: formData.get("date"),
      time: formData.get("time"),
      specialRequests: formData.get("special-requests") || "",
    })

    // Initialize Supabase client
    const supabase = createServerSupabaseClient()

    // Store reservation in database
    const { data: reservation, error } = await supabase
      .from("reservations")
      .insert({
        customer_name: validatedData.name,
        customer_email: validatedData.email,
        customer_phone: validatedData.phone,
        party_size: validatedData.partySize,
        reservation_date: validatedData.date,
        reservation_time: validatedData.time,
        special_requests: validatedData.specialRequests,
        status: "pending",
      })
      .select()
      .single()

    if (error) {
      console.error("Error storing reservation:", error)
      return { success: false, error: "Failed to store reservation" }
    }

    // Send emails
    await sendAdminNotification(validatedData)
    await sendCustomerConfirmation(validatedData)

    return { success: true }
  } catch (error) {
    console.error("Reservation submission error:", error)
    return {
      success: false,
      error:
        error instanceof z.ZodError
          ? error.errors.map((e) => `${e.path}: ${e.message}`).join(", ")
          : "Failed to process reservation",
    }
  }
}

async function sendAdminNotification(data: z.infer<typeof reservationSchema>) {
  if (!process.env.EMAIL_SERVER_USER || !process.env.EMAIL_SERVER_PASSWORD) {
    console.error("Email server configuration missing")
    return false
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_SERVER_HOST || "smtp.zoho.com",
    port: Number.parseInt(process.env.EMAIL_SERVER_PORT || "465"),
    secure: process.env.EMAIL_SERVER_SECURE === "true" || true,
    auth: {
      user: process.env.EMAIL_SERVER_USER,
      pass: process.env.EMAIL_SERVER_PASSWORD,
    },
  })

  const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
        <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
      </div>
      
      <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
        <h2>New Reservation Request</h2>
        
        <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
          <p><strong>Customer:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Party Size:</strong> ${data.partySize}</p>
          <p><strong>Date:</strong> ${formattedDate}</p>
          <p><strong>Time:</strong> ${data.time}</p>
          <p><strong>Special Requests:</strong> ${data.specialRequests || "None"}</p>
        </div>
        
        <p>Please contact the customer to confirm this reservation.</p>
      </div>
      
      <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
        <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
        <p>This is an automated email, please do not reply.</p>
      </div>
    </div>
  `

  const mailOptions = {
    from: process.env.EMAIL_FROM || `"El Fogón Veracruzano" <${process.env.EMAIL_SERVER_USER}>`,
    to: "info@elfogonveracruzano.com",
    subject: `New Reservation Request - ${data.name} - ${formattedDate}`,
    html: htmlContent,
  }

  try {
    await transporter.sendMail(mailOptions)
    return true
  } catch (error) {
    console.error("Error sending admin notification:", error)
    return false
  }
}

async function sendCustomerConfirmation(data: z.infer<typeof reservationSchema>) {
  if (!process.env.EMAIL_SERVER_USER || !process.env.EMAIL_SERVER_PASSWORD) {
    console.error("Email server configuration missing")
    return false
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_SERVER_HOST || "smtp.zoho.com",
    port: Number.parseInt(process.env.EMAIL_SERVER_PORT || "465"),
    secure: process.env.EMAIL_SERVER_SECURE === "true" || true,
    auth: {
      user: process.env.EMAIL_SERVER_USER,
      pass: process.env.EMAIL_SERVER_PASSWORD,
    },
  })

  const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
        <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
      </div>
      
      <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
        <h2>Reservation Request Received</h2>
        
        <p>Dear ${data.name},</p>
        
        <p>Thank you for your reservation request at El Fogón Veracruzano. We have received your request for:</p>
        
        <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
          <p><strong>Date:</strong> ${formattedDate}</p>
          <p><strong>Time:</strong> ${data.time}</p>
          <p><strong>Party Size:</strong> ${data.partySize}</p>
          <p><strong>Special Requests:</strong> ${data.specialRequests || "None"}</p>
        </div>
        
        <p>Our team will contact you shortly at ${data.phone} to confirm your reservation.</p>
        
        <p>If you need to make any changes to your reservation, please call us at (573) 530-0626.</p>
        
        <p>We look forward to serving you!</p>
        
        <p>Warm regards,<br>
        The Team at El Fogón Veracruzano</p>
      </div>
      
      <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
        <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
        <p>923 E Broadway, Columbia, MO 65201</p>
        <p>This is an automated email, please do not reply.</p>
      </div>
    </div>
  `

  const mailOptions = {
    from: process.env.EMAIL_FROM || `"El Fogón Veracruzano" <${process.env.EMAIL_SERVER_USER}>`,
    to: data.email,
    subject: `Reservation Request Confirmation - El Fogón Veracruzano`,
    html: htmlContent,
  }

  try {
    await transporter.sendMail(mailOptions)
    return true
  } catch (error) {
    console.error("Error sending customer confirmation:", error)
    return false
  }
}
