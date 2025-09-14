"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { DatabaseChangeEvent } from "@/lib/database"
import { Bell, Plus, Edit, Trash2 } from "lucide-react"

interface NotificationCenterProps {
  notifications: DatabaseChangeEvent[]
}

export function NotificationCenter({ notifications }: NotificationCenterProps) {
  const getOperationIcon = (operation: string) => {
    switch (operation) {
      case "INSERT":
        return <Plus className="w-3 h-3" />
      case "UPDATE":
        return <Edit className="w-3 h-3" />
      case "DELETE":
        return <Trash2 className="w-3 h-3" />
      default:
        return <Bell className="w-3 h-3" />
    }
  }

  const getOperationColor = (operation: string) => {
    switch (operation) {
      case "INSERT":
        return "bg-chart-2 text-white"
      case "UPDATE":
        return "bg-accent text-accent-foreground"
      case "DELETE":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString()
  }

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Live Notifications
          {notifications.length > 0 && (
            <Badge className="bg-accent text-accent-foreground">{notifications.length}</Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No notifications yet. Database changes will appear here in real-time.
            </p>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <Badge className={getOperationColor(notification.operation)}>
                    {getOperationIcon(notification.operation)}
                    {notification.operation}
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-card-foreground">Order #{notification.data.id}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {notification.data.customer_name} - {notification.data.product}
                    </p>
                    <p className="text-xs text-muted-foreground">{formatTime(notification.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
