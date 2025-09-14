// API route for bulk operations
import { type NextRequest, NextResponse } from "next/server"
import { database } from "../../../lib/database"

export async function POST(request: NextRequest) {
  try {
    const { operation, data } = await request.json()

    switch (operation) {
      case "create_multiple": {
        if (!Array.isArray(data)) {
          return NextResponse.json(
            {
              success: false,
              message: "Data must be an array for bulk create",
            },
            { status: 400 },
          )
        }

        const createdOrders = []
        for (const orderData of data) {
          // Validate required fields
          const requiredFields = ["customer_name", "product", "quantity", "price", "status"]
          for (const field of requiredFields) {
            if (!orderData[field]) {
              return NextResponse.json(
                {
                  success: false,
                  message: `Missing required field: ${field} in order data`,
                },
                { status: 400 },
              )
            }
          }

          const order = await database.createOrder(orderData)
          createdOrders.push(order)
        }

        return NextResponse.json({
          success: true,
          data: createdOrders,
          message: `Created ${createdOrders.length} orders`,
        })
      }

      case "update_status": {
        const { order_ids, new_status } = data

        if (!Array.isArray(order_ids) || !new_status) {
          return NextResponse.json(
            {
              success: false,
              message: "order_ids must be an array and new_status is required",
            },
            { status: 400 },
          )
        }

        const updatedOrders = []
        for (const id of order_ids) {
          const order = await database.updateOrder(id, { status: new_status })
          if (order) {
            updatedOrders.push(order)
          }
        }

        return NextResponse.json({
          success: true,
          data: updatedOrders,
          message: `Updated ${updatedOrders.length} orders to ${new_status}`,
        })
      }

      default:
        return NextResponse.json(
          {
            success: false,
            message: "Invalid operation. Supported operations: create_multiple, update_status",
          },
          { status: 400 },
        )
    }
  } catch (error) {
    console.error("[v0] Bulk operation error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Bulk operation failed",
      },
      { status: 500 },
    )
  }
}
