// Client-side API helper functions
export class ApiClient {
  private baseUrl = ""

  async fetchOrders() {
    const response = await fetch(`${this.baseUrl}/api/orders`)
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result.data
  }

  async fetchOrdersByStatus(status: string) {
    const response = await fetch(`${this.baseUrl}/api/orders/status/${status}`)
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result.data
  }

  async createOrder(orderData: any) {
    const response = await fetch(`${this.baseUrl}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    })
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result.data
  }

  async updateOrder(id: number, updates: any) {
    const response = await fetch(`${this.baseUrl}/api/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    })
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result.data
  }

  async deleteOrder(id: number) {
    const response = await fetch(`${this.baseUrl}/api/orders/${id}`, {
      method: "DELETE",
    })
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result
  }

  async fetchStats() {
    const response = await fetch(`${this.baseUrl}/api/stats`)
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result.data
  }

  async bulkCreateOrders(orders: any[]) {
    const response = await fetch(`${this.baseUrl}/api/bulk`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        operation: "create_multiple",
        data: orders,
      }),
    })
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result.data
  }

  async bulkUpdateStatus(orderIds: number[], newStatus: string) {
    const response = await fetch(`${this.baseUrl}/api/bulk`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        operation: "update_status",
        data: { order_ids: orderIds, new_status: newStatus },
      }),
    })
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result.data
  }

  async controlServer(action: "start" | "stop" | "status") {
    const method = action === "status" ? "GET" : "POST"
    const body = action === "status" ? undefined : JSON.stringify({ action })

    const response = await fetch(`${this.baseUrl}/api/server`, {
      method,
      headers: action === "status" ? {} : { "Content-Type": "application/json" },
      body,
    })
    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message)
    }
    return result
  }
}

// Singleton instance
export const apiClient = new ApiClient()
