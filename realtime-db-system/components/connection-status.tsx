"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wifi, WifiOff, Server, Users } from "lucide-react"

interface ConnectionStatusProps {
  isConnected: boolean
  serverRunning: boolean
  connectedClients: number
}

export function ConnectionStatus({ isConnected, serverRunning, connectedClients }: ConnectionStatusProps) {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center gap-2">
          <Server className="w-5 h-5" />
          Connection Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">WebSocket</span>
          <Badge className={isConnected ? "bg-chart-2 text-white" : "bg-destructive text-destructive-foreground"}>
            {isConnected ? (
              <>
                <Wifi className="w-3 h-3 mr-1" />
                Connected
              </>
            ) : (
              <>
                <WifiOff className="w-3 h-3 mr-1" />
                Disconnected
              </>
            )}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Server</span>
          <Badge className={serverRunning ? "bg-chart-2 text-white" : "bg-muted text-muted-foreground"}>
            {serverRunning ? "Running" : "Stopped"}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Clients</span>
          <Badge className="bg-primary text-primary-foreground">
            <Users className="w-3 h-3 mr-1" />
            {connectedClients}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
