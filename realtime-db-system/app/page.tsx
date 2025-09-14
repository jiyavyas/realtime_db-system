"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RealtimeClient } from "@/lib/websocket-client"
import type { Order, DatabaseChangeEvent } from "@/lib/database"
import { OrdersTable } from "@/components/orders-table"
import { ConnectionStatus } from "@/components/connection-status"
import { NotificationCenter } from "@/components/notification-center"
import { ServerControls } from "@/components/server-controls"

export default function Dashboard() {
  const [orders, setOrders] = useState<Order[]>([])
  const [notifications, setNotifications] = useState<DatabaseChangeEvent[]>([])
  const [isConnected, setIsConnected] = useState(false)
  const [realtimeClient] = useState(() => new RealtimeClient())
  const [serverStatus, setServerStatus] = useState<{
    running: boolean
    clients: number
  }>({ running: false, clients: 0 })

  useEffect(() => {
    // Load initial data
    loadOrders()
    checkServerStatus()

    // Setup WebSocket connection
    const connectWebSocket = async () => {
      try {
        await realtimeClient.connect()
        setIsConnected(true)
      } catch (error) {
        console.error(" Failed to connect to WebSocket:", error)
        setIsConnected(false)
      }
    }

    // Setup event listeners
    realtimeClient.on("initial_data", (data: Order[]) => {
      console.log(" Received initial data:", data.length, "orders")
      setOrders(data)
    })

    realtimeClient.on("database_change", (changeEvent: DatabaseChangeEvent) => {
      console.log(" Database change received:", changeEvent.operation)

      // Update orders list
      setOrders((prevOrders) => {
        switch (changeEvent.operation) {
          case "INSERT":
            return [changeEvent.data, ...prevOrders]
          case "UPDATE":
            return prevOrders.map((order) => (order.id === changeEvent.data.id ? changeEvent.data : order))
          case "DELETE":
            return prevOrders.filter((order) => order.id !== changeEvent.data.id)
          default:
            return prevOrders
        }
      })

      // Add to notifications
      setNotifications((prev) => [changeEvent, ...prev.slice(0, 49)]) // Keep last 50
    })

    connectWebSocket()

    return () => {
      realtimeClient.disconnect()
    }
  }, [realtimeClient])

  const loadOrders = async () => {
    try {
      const response = await fetch("/api/orders")
      const result = await response.json()
      if (result.success) {
        setOrders(result.data)
      }
    } catch (error) {
      console.error(" Error loading orders:", error)
    }
  }

  const checkServerStatus = async () => {
    try {
      const response = await fetch("/api/server")
      const result = await response.json()
      if (result.success) {
        setServerStatus({
          running: result.running,
          clients: result.clients,
        })
      }
    } catch (error) {
      console.error(" Error checking server status:", error)
    }
  }

  const getStatusCounts = () => {
    return orders.reduce(
      (acc, order) => {
        acc[order.status] = (acc[order.status] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
  }

  const statusCounts = getStatusCounts()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-card-foreground">Real-time Database Monitor</h1>
            <p className="text-muted-foreground">Monitor order changes and system status in real-time</p>
          </div>
          <ServerControls onStatusChange={checkServerStatus} />
        </div>

        {/* Connection Status Alert */}
        {!isConnected && (
          <Alert className="border-destructive/50 text-destructive">
            <AlertDescription>
              WebSocket connection lost. Real-time updates are disabled. Check server status.
            </AlertDescription>
          </Alert>
        )}

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Total Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{orders.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-1">{statusCounts.pending || 0}</div>
            </CardContent>
          </Card>

          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Processing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{statusCounts.processing || 0}</div>
            </CardContent>
          </Card>

          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-2">{statusCounts.completed || 0}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders Table */}
          <div className="lg:col-span-2">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Orders</CardTitle>
                <CardDescription>Real-time order management</CardDescription>
              </CardHeader>
              <CardContent>
                <OrdersTable orders={orders} onOrderUpdate={loadOrders} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Connection Status */}
            <ConnectionStatus
              isConnected={isConnected}
              serverRunning={serverStatus.running}
              connectedClients={serverStatus.clients}
            />

            {/* Notifications */}
            <NotificationCenter notifications={notifications} />
          </div>
        </div>
      </div>
    </div>
  )
}
