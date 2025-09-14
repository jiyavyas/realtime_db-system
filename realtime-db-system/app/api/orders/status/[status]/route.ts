// API route to get orders by status
import { type NextRequest, NextResponse } from "next/server"
import { database } from "../../../../../lib/database"

export async function GET(request: NextRequest, { params }: { params: { status: string } }) {
  try {
    const status = params.status as "pending" | "processing" | "completed" | "cancelled"

    // Validate status
    const validStatuses = ["pending", "processing", "completed", "cancelled"]
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid status. Must be one of: pending, processing, completed, cancelled",
        },
        { status: 400 },
      )
    }

    const orders = database.getOrdersByStatus(status)
    return NextResponse.json({
      success: true,
      data: orders,
      count: orders.length,
    })
  } catch (error) {
    console.error("[v0] Error fetching orders by status:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch orders by status",
      },
      { status: 500 },
    )
  }
}
