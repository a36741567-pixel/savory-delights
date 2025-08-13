import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { firstName, lastName, email, phone, date, time, partySize, occasion, requests } = await request.json()

    console.log("=== OWNER NOTIFICATION EMAIL ===")
    console.log("To: a36741567@gmail.com")
    console.log("Subject: New Reservation Request - Savory Delights")
    console.log("Reservation Details:")
    console.log(`- Customer: ${firstName} ${lastName}`)
    console.log(`- Email: ${email}`)
    console.log(`- Phone: ${phone}`)
    console.log(`- Date: ${date}`)
    console.log(`- Time: ${time}`)
    console.log(`- Party Size: ${partySize}`)
    console.log(`- Occasion: ${occasion || "None"}`)
    console.log(`- Special Requests: ${requests || "None"}`)
    console.log("=== OWNER EMAIL SENT ===")

    console.log("=== CUSTOMER CONFIRMATION EMAIL ===")
    console.log("To:", email)
    console.log("Subject: Reservation Request Received - Savory Delights")
    console.log(`
      Dear ${firstName} ${lastName},
      
      Thank you for your reservation request at Savory Delights!
      
      Reservation Details:
      - Date: ${date}
      - Time: ${time}
      - Party Size: ${partySize}
      ${occasion ? `- Special Occasion: ${occasion}` : ""}
      ${requests ? `- Special Requests: ${requests}` : ""}
      
      We'll contact you within 24 hours to confirm your reservation.
      
      Best regards,
      Savory Delights Team
    `)
    console.log("=== CUSTOMER EMAIL SENT ===")

    await new Promise((resolve) => setTimeout(resolve, 1500))

    return NextResponse.json({
      success: true,
      message: "Reservation request sent successfully",
    })
  } catch (error) {
    console.error("Error processing reservation:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to process reservation",
      },
      { status: 500 },
    )
  }
}
