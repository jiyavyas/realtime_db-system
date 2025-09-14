// API routes for individual order operations
import { type NextRequest, NextResponse } from "next/server"
import { database } from "../../../../lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid order ID",
        },
        { status: 400 },
      )
    }

    const order = database.getOrder(id)
    if (!order) {
      return NextResponse.json(
        {
          success: false,
          message: "Order not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({ success: true, data: order })
  } catch (error) {
    console.error("[v0] Error fetching order:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch order",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid order ID",
        },
        { status: 400 },
      )
    }

    const updates = await request.json()
    const order = await database.updateOrder(id, updates)

    if (!order) {
      return NextResponse.json(
        {
          success: false,
          message: "Order not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({ success: true, data: order })
  } catch (error) {
    console.error("[v0] Error updating order:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update order",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid order ID",
        },
        { status: 400 },
      )
    }

    const deleted = await database.deleteOrder(id)

    if (!deleted) {
      return NextResponse.json(
        {
          success: false,
          message: "Order not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({ success: true, message: "Order deleted" })
  } catch (error) {
    console.error("[v0] Error deleting order:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete order",
      },
      { status: 500 },
    )
  }
}
