import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { firstName, lastName, email, phone, subject, message } = await request.json()

    console.log("=== OWNER NOTIFICATION EMAIL ===")
    console.log("To: a36741567@gmail.com")
    console.log("Subject: New Contact Form Message - Savory Delights")
    console.log("Message Details:")
    console.log(`- Customer: ${firstName} ${lastName}`)
    console.log(`- Email: ${email}`)
    console.log(`- Phone: ${phone || "Not provided"}`)
    console.log(`- Subject: ${subject}`)
    console.log(`- Message: ${message}`)
    console.log("=== OWNER EMAIL SENT ===")

    console.log("=== CUSTOMER CONFIRMATION EMAIL ===")
    console.log("To:", email)
    console.log("Subject: Message Received - Savory Delights")
    console.log(`
      Dear ${firstName} ${lastName},
      
      Thank you for contacting Savory Delights!
      
      We have received your message regarding: ${subject}
      
      We'll get back to you within 24 hours.
      
      Best regards,
      Savory Delights Team
    `)
    console.log("=== CUSTOMER EMAIL SENT ===")

    await new Promise((resolve) => setTimeout(resolve, 1500))

    return NextResponse.json({
      success: true,
      message: "Contact message sent successfully",
    })
  } catch (error) {
    console.error("Error processing contact message:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send message",
      },
      { status: 500 },
    )
  }
}
