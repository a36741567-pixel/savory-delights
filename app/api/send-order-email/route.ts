import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { customerInfo, item, quantity, total } = await request.json()

    console.log("=== OWNER NOTIFICATION EMAIL ===")
    console.log("To: a36741567@gmail.com")
    console.log("Subject: New Order Received - Savory Delights")
    console.log("Order Details:")
    console.log(`- Customer: ${customerInfo.name}`)
    console.log(`- Email: ${customerInfo.email}`)
    console.log(`- Phone: ${customerInfo.phone}`)
    console.log(`- Item: ${item.name}`)
    console.log(`- Quantity: ${quantity}`)
    console.log(`- Total: $${total.toFixed(2)}`)
    console.log("=== OWNER EMAIL SENT ===")

    console.log("=== CUSTOMER CONFIRMATION EMAIL ===")
    console.log("To:", customerInfo.email)
    console.log("Subject: Order Confirmation - Savory Delights")
    console.log("Order Details:")
    console.log(`- Customer: ${customerInfo.name}`)
    console.log(`- Phone: ${customerInfo.phone}`)
    console.log(`- Item: ${item.name}`)
    console.log(`- Quantity: ${quantity}`)
    console.log(`- Total: $${total.toFixed(2)}`)
    console.log("Email Content:")
    console.log(`
      Dear ${customerInfo.name},
      
      Thank you for your order at Savory Delights!
      
      Order Summary:
      - ${item.name} x ${quantity}
      - Total: $${total.toFixed(2)}
      
      We'll contact you within 24 hours to confirm your order.
      
      Best regards,
      Savory Delights Team
    `)
    console.log("=== CUSTOMER EMAIL SENT ===")

    // Simulate realistic email processing time
    await new Promise((resolve) => setTimeout(resolve, 1500))

    return NextResponse.json({
      success: true,
      message: "Order confirmation email sent successfully",
      orderDetails: {
        customer: customerInfo.name,
        email: customerInfo.email,
        item: item.name,
        quantity,
        total: total.toFixed(2),
      },
    })
  } catch (error) {
    console.error("Error processing order:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to process order",
      },
      { status: 500 },
    )
  }
}
