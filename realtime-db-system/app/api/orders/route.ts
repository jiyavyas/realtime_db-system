// API routes for order operations
import { type NextRequest, NextResponse } from "next/server"
import { database } from "../../../lib/database"

export async function GET() {
  try {
    const orders = database.getAllOrders()
    return NextResponse.json({ success: true, data: orders })
  } catch (error) {
    console.error("[v0] Error fetching orders:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch orders",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const orderData = await request.json()

    // Validate required fields
    const requiredFields = ["customer_name", "product", "quantity", "price", "status"]
    for (const field of requiredFields) {
      if (!orderData[field]) {
        return NextResponse.json(
          {
            success: false,
            message: `Missing required field: ${field}`,
          },
          { status: 400 },
        )
      }
    }

    const order = await database.createOrder(orderData)
    return NextResponse.json({ success: true, data: order }, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating order:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create order",
      },
      { status: 500 },
    )
  }
}
