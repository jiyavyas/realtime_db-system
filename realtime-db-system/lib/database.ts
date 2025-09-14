// Simple in-memory database with file persistence and change detection
import { EventEmitter } from "events"
import fs from "fs/promises"
import path from "path"

export interface Order {
  id: number
  customer_name: string
  product: string
  quantity: number
  price: number
  status: "pending" | "processing" | "completed" | "cancelled"
  created_at: Date
  updated_at: Date
}

export type DatabaseChangeEvent = {
  operation: "INSERT" | "UPDATE" | "DELETE"
  table: "orders"
  data: Order
  old_data?: Order
  timestamp: Date
}

class Database extends EventEmitter {
  private orders: Map<number, Order> = new Map()
  private nextId = 1
  private dataFile = path.join(process.cwd(), "data", "orders.json")

  constructor() {
    super()
    this.loadData()
  }

  private async loadData() {
    try {
      await fs.mkdir(path.dirname(this.dataFile), { recursive: true })
      const data = await fs.readFile(this.dataFile, "utf-8")
      const orders = JSON.parse(data) as Order[]

      orders.forEach((order) => {
        // Convert date strings back to Date objects
        order.created_at = new Date(order.created_at)
        order.updated_at = new Date(order.updated_at)
        this.orders.set(order.id, order)
        this.nextId = Math.max(this.nextId, order.id + 1)
      })

      console.log(` Loaded ${orders.length} orders from database`)
    } catch (error) {
      console.log(" No existing data file found, starting with empty database")
      await this.saveData()
    }
  }

  private async saveData() {
    try {
      const orders = Array.from(this.orders.values())
      await fs.writeFile(this.dataFile, JSON.stringify(orders, null, 2))
    } catch (error) {
      console.error(" Error saving data:", error)
    }
  }

  // Create a new order
  async createOrder(orderData: Omit<Order, "id" | "created_at" | "updated_at">): Promise<Order> {
    const now = new Date()
    const order: Order = {
      ...orderData,
      id: this.nextId++,
      created_at: now,
      updated_at: now,
    }

    this.orders.set(order.id, order)
    await this.saveData()

    // Emit change event
    const changeEvent: DatabaseChangeEvent = {
      operation: "INSERT",
      table: "orders",
      data: order,
      timestamp: now,
    }

    this.emit("change", changeEvent)
    console.log(" Order created:", order.id)

    return order
  }

  // Update an existing order
  async updateOrder(id: number, updates: Partial<Omit<Order, "id" | "created_at">>): Promise<Order | null> {
    const existingOrder = this.orders.get(id)
    if (!existingOrder) {
      return null
    }

    const oldOrder = { ...existingOrder }
    const updatedOrder: Order = {
      ...existingOrder,
      ...updates,
      updated_at: new Date(),
    }

    this.orders.set(id, updatedOrder)
    await this.saveData()

    // Emit change event
    const changeEvent: DatabaseChangeEvent = {
      operation: "UPDATE",
      table: "orders",
      data: updatedOrder,
      old_data: oldOrder,
      timestamp: new Date(),
    }

    this.emit("change", changeEvent)
    console.log("[v0] Order updated:", id)

    return updatedOrder
  }

  // Delete an order
  async deleteOrder(id: number): Promise<boolean> {
    const existingOrder = this.orders.get(id)
    if (!existingOrder) {
      return false
    }

    this.orders.delete(id)
    await this.saveData()

    // Emit change event
    const changeEvent: DatabaseChangeEvent = {
      operation: "DELETE",
      table: "orders",
      data: existingOrder,
      timestamp: new Date(),
    }

    this.emit("change", changeEvent)
    console.log(" Order deleted:", id)

    return true
  }

  // Get all orders
  getAllOrders(): Order[] {
    return Array.from(this.orders.values()).sort((a, b) => b.created_at.getTime() - a.created_at.getTime())
  }

  // Get order by ID
  getOrder(id: number): Order | null {
    return this.orders.get(id) || null
  }

  // Get orders by status
  getOrdersByStatus(status: Order["status"]): Order[] {
    return this.getAllOrders().filter((order) => order.status === status)
  }
}

// Singleton instance
export const database = new Database()
