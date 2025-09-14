"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Order } from "@/lib/database"
import { Plus, Edit, Trash2 } from "lucide-react"

interface OrdersTableProps {
  orders: Order[]
  onOrderUpdate: () => void
}

export function OrdersTable({ orders, onOrderUpdate }: OrdersTableProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingOrder, setEditingOrder] = useState<Order | null>(null)

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-chart-1 text-white"
      case "processing":
        return "bg-accent text-accent-foreground"
      case "completed":
        return "bg-chart-2 text-white"
      case "cancelled":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const handleCreateOrder = async (formData: FormData) => {
    const orderData = {
      customer_name: formData.get("customer_name") as string,
      product: formData.get("product") as string,
      quantity: Number.parseInt(formData.get("quantity") as string),
      price: Number.parseFloat(formData.get("price") as string),
      status: formData.get("status") as Order["status"],
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      })

      if (response.ok) {
        setIsCreateDialogOpen(false)
        onOrderUpdate()
      }
    } catch (error) {
      console.error(" Error creating order:", error)
    }
  }

  const handleUpdateOrder = async (id: number, formData: FormData) => {
    const updates = {
      customer_name: formData.get("customer_name") as string,
      product: formData.get("product") as string,
      quantity: Number.parseInt(formData.get("quantity") as string),
      price: Number.parseFloat(formData.get("price") as string),
      status: formData.get("status") as Order["status"],
    }

    try {
      const response = await fetch(`/api/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        setEditingOrder(null)
        onOrderUpdate()
      }
    } catch (error) {
      console.error("[v0] Error updating order:", error)
    }
  }

  const handleDeleteOrder = async (id: number) => {
    if (!confirm("Are you sure you want to delete this order?")) return

    try {
      const response = await fetch(`/api/orders/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        onOrderUpdate()
      }
    } catch (error) {
      console.error(" Error deleting order:", error)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-card-foreground">Recent Orders</h3>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Order
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Order</DialogTitle>
            </DialogHeader>
            <OrderForm onSubmit={handleCreateOrder} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-mono text-sm">{order.id}</TableCell>
                <TableCell>{order.customer_name}</TableCell>
                <TableCell>{order.product}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>${order.price.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setEditingOrder(order)} className="h-8 w-8 p-0">
                      <Edit className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteOrder(order.id)}
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editingOrder} onOpenChange={() => setEditingOrder(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Order #{editingOrder?.id}</DialogTitle>
          </DialogHeader>
          {editingOrder && (
            <OrderForm order={editingOrder} onSubmit={(formData) => handleUpdateOrder(editingOrder.id, formData)} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function OrderForm({ order, onSubmit }: { order?: Order; onSubmit: (formData: FormData) => void }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit(new FormData(e.currentTarget))
      }}
      className="space-y-4"
    >
      <div>
        <Label htmlFor="customer_name">Customer Name</Label>
        <Input id="customer_name" name="customer_name" defaultValue={order?.customer_name} required />
      </div>
      <div>
        <Label htmlFor="product">Product</Label>
        <Input id="product" name="product" defaultValue={order?.product} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="quantity">Quantity</Label>
          <Input id="quantity" name="quantity" type="number" min="1" defaultValue={order?.quantity} required />
        </div>
        <div>
          <Label htmlFor="price">Price</Label>
          <Input id="price" name="price" type="number" step="0.01" min="0" defaultValue={order?.price} required />
        </div>
      </div>
      <div>
        <Label htmlFor="status">Status</Label>
        <Select name="status" defaultValue={order?.status || "pending"}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
        {order ? "Update Order" : "Create Order"}
      </Button>
    </form>
  )
}
