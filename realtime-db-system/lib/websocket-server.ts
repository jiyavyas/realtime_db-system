// WebSocket server for real-time notifications
import { WebSocketServer, WebSocket } from "ws"
import { database, type DatabaseChangeEvent } from "./database"

export class RealtimeNotificationServer {
  private wss: WebSocketServer | null = null
  private clients: Set<WebSocket> = new Set()

  constructor(private port = 8080) {
    this.setupDatabaseListeners()
  }

  start() {
    this.wss = new WebSocketServer({ port: this.port })

    this.wss.on("connection", (ws: WebSocket) => {
      console.log(" New WebSocket client connected")
      this.clients.add(ws)

      // Send current orders to new client
      const orders = database.getAllOrders()
      ws.send(
        JSON.stringify({
          type: "initial_data",
          data: orders,
        }),
      )

      ws.on("close", () => {
        console.log(" WebSocket client disconnected")
        this.clients.delete(ws)
      })

      ws.on("error", (error) => {
        console.error(" WebSocket error:", error)
        this.clients.delete(ws)
      })
    })

    console.log(`WebSocket server started on port ${this.port}`)
  }

  stop() {
    if (this.wss) {
      this.wss.close()
      this.clients.clear()
      console.log(" WebSocket server stopped")
    }
  }

  private setupDatabaseListeners() {
    database.on("change", (changeEvent: DatabaseChangeEvent) => {
      console.log("Broadcasting database change:", changeEvent.operation)
      this.broadcastChange(changeEvent)
    })
  }

  private broadcastChange(changeEvent: DatabaseChangeEvent) {
    const message = JSON.stringify({
      type: "database_change",
      data: changeEvent,
    })

    // Send to all connected clients
    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message)
      }
    })
  }

  getConnectedClientsCount(): number {
    return this.clients.size
  }
}

// Singleton instance
export const realtimeServer = new RealtimeNotificationServer()
