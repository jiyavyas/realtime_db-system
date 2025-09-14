// API route to start/stop the WebSocket server
import { type NextRequest, NextResponse } from "next/server"
import { realtimeServer } from "../../../lib/websocket-server"

let serverStarted = false

export async function POST(request: NextRequest) {
  try {
    const { action } = await request.json()

    if (action === "start" && !serverStarted) {
      realtimeServer.start()
      serverStarted = true
      return NextResponse.json({
        success: true,
        message: "WebSocket server started",
        clients: realtimeServer.getConnectedClientsCount(),
      })
    } else if (action === "stop" && serverStarted) {
      realtimeServer.stop()
      serverStarted = false
      return NextResponse.json({
        success: true,
        message: "WebSocket server stopped",
      })
    } else if (action === "status") {
      return NextResponse.json({
        success: true,
        running: serverStarted,
        clients: realtimeServer.getConnectedClientsCount(),
      })
    }

    return NextResponse.json({
      success: false,
      message: `Server is already ${serverStarted ? "running" : "stopped"}`,
    })
  } catch (error) {
    console.error("[v0] Server control error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    running: serverStarted,
    clients: realtimeServer.getConnectedClientsCount(),
  })
}
