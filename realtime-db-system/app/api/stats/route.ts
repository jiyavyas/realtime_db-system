// API route for database statistics
import { NextResponse } from "next/server"
import { database } from "../../../lib/database"

export async function GET() {
  try {
    const orders = database.getAllOrders()

    // Calculate statistics
    const stats = {
      total_orders: orders.length,
      status_breakdown: orders.reduce(
        (acc, order) => {
          acc[order.status] = (acc[order.status] || 0) + 1
          return acc
        },
        {} as Record<string, number>,
      ),
      total_revenue: orders
        .filter((order) => order.status === "completed")
        .reduce((sum, order) => sum + order.price * order.quantity, 0),
      average_order_value:
        orders.length > 0 ? orders.reduce((sum, order) => sum + order.price * order.quantity, 0) / orders.length : 0,
      recent_orders: orders.slice(0, 5).map((order) => ({
        id: order.id,
        customer_name: order.customer_name,
        product: order.product,
        status: order.status,
        created_at: order.created_at,
      })),
    }

    return NextResponse.json({
      success: true,
      data: stats,
    })
  } catch (error) {
    console.error("[v0] Error fetching stats:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch statistics",
      },
      { status: 500 },
    )
  }
}
