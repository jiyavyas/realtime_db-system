"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Play, Square, RotateCcw } from "lucide-react"

interface ServerControlsProps {
  onStatusChange: () => void
}

export function ServerControls({ onStatusChange }: ServerControlsProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleServerAction = async (action: "start" | "stop") => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/server", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      })

      if (response.ok) {
        onStatusChange()
      }
    } catch (error) {
      console.error(" Server action error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={() => handleServerAction("start")}
        disabled={isLoading}
        className="bg-chart-2 text-white hover:bg-chart-2/90"
      >
        <Play className="w-4 h-4 mr-2" />
        Start Server
      </Button>
      <Button
        onClick={() => handleServerAction("stop")}
        disabled={isLoading}
        variant="outline"
        className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
      >
        <Square className="w-4 h-4 mr-2" />
        Stop Server
      </Button>
      <Button onClick={onStatusChange} disabled={isLoading} variant="outline">
        <RotateCcw className="w-4 h-4" />
      </Button>
    </div>
  )
}
