# API Reference

Complete API documentation for the Real-time Database Change Notification System.

## Base URL

\`\`\`
http://localhost:3000/api
\`\`\`

## Authentication

Currently, no authentication is required. In production, implement proper authentication and authorization.

## Response Format

All API responses follow this format:

\`\`\`json
{
  "success": boolean,
  "data": any,
  "message": string,
  "error": string
}
\`\`\`

## Orders API

### List All Orders

Get all orders in the system.

\`\`\`http
GET /api/orders
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "customer_name": "John Doe",
      "product": "Laptop",
      "quantity": 1,
      "price": 999.99,
      "status": "pending",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
\`\`\`

### Get Single Order

Get a specific order by ID.

\`\`\`http
GET /api/orders/{id}
\`\`\`

**Parameters:**
- `id` (number): Order ID

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "customer_name": "John Doe",
    "product": "Laptop",
    "quantity": 1,
    "price": 999.99,
    "status": "pending",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
\`\`\`

### Create Order

Create a new order.

\`\`\`http
POST /api/orders
Content-Type: application/json
\`\`\`

**Request Body:**
\`\`\`json
{
  "customer_name": "Jane Smith",
  "product": "Wireless Mouse",
  "quantity": 2,
  "price": 29.99,
  "status": "pending"
}
\`\`\`

**Required Fields:**
- `customer_name` (string): Customer name
- `product` (string): Product name
- `quantity` (number): Quantity ordered
- `price` (number): Unit price
- `status` (string): Order status (`pending`, `processing`, `completed`, `cancelled`)

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 2,
    "customer_name": "Jane Smith",
    "product": "Wireless Mouse",
    "quantity": 2,
    "price": 29.99,
    "status": "pending",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
\`\`\`

### Update Order

Update an existing order.

\`\`\`http
PUT /api/orders/{id}
Content-Type: application/json
\`\`\`

**Parameters:**
- `id` (number): Order ID

**Request Body:**
\`\`\`json
{
  "status": "completed",
  "quantity": 3
}
\`\`\`

**Optional Fields:**
- `customer_name` (string)
- `product` (string)
- `quantity` (number)
- `price` (number)
- `status` (string)

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "customer_name": "John Doe",
    "product": "Laptop",
    "quantity": 3,
    "price": 999.99,
    "status": "completed",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T01:00:00.000Z"
  }
}
\`\`\`

### Delete Order

Delete an order.

\`\`\`http
DELETE /api/orders/{id}
\`\`\`

**Parameters:**
- `id` (number): Order ID

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Order deleted"
}
\`\`\`

### Get Orders by Status

Get all orders with a specific status.

\`\`\`http
GET /api/orders/status/{status}
\`\`\`

**Parameters:**
- `status` (string): Order status (`pending`, `processing`, `completed`, `cancelled`)

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "customer_name": "John Doe",
      "product": "Laptop",
      "quantity": 1,
      "price": 999.99,
      "status": "pending",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
\`\`\`

## Statistics API

### Get Database Statistics

Get comprehensive statistics about orders and system performance.

\`\`\`http
GET /api/stats
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "total_orders": 10,
    "status_breakdown": {
      "pending": 3,
      "processing": 2,
      "completed": 4,
      "cancelled": 1
    },
    "total_revenue": 2499.95,
    "average_order_value": 249.995,
    "recent_orders": [
      {
        "id": 10,
        "customer_name": "Recent Customer",
        "product": "Recent Product",
        "status": "pending",
        "created_at": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
\`\`\`

## Bulk Operations API

### Bulk Create Orders

Create multiple orders in a single request.

\`\`\`http
POST /api/bulk
Content-Type: application/json
\`\`\`

**Request Body:**
\`\`\`json
{
  "operation": "create_multiple",
  "data": [
    {
      "customer_name": "Customer 1",
      "product": "Product 1",
      "quantity": 1,
      "price": 99.99,
      "status": "pending"
    },
    {
      "customer_name": "Customer 2",
      "product": "Product 2",
      "quantity": 2,
      "price": 49.99,
      "status": "processing"
    }
  ]
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 11,
      "customer_name": "Customer 1",
      "product": "Product 1",
      "quantity": 1,
      "price": 99.99,
      "status": "pending",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "message": "Created 2 orders"
}
\`\`\`

### Bulk Update Status

Update the status of multiple orders.

\`\`\`http
POST /api/bulk
Content-Type: application/json
\`\`\`

**Request Body:**
\`\`\`json
{
  "operation": "update_status",
  "data": {
    "order_ids": [1, 2, 3],
    "new_status": "completed"
  }
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "customer_name": "John Doe",
      "product": "Laptop",
      "quantity": 1,
      "price": 999.99,
      "status": "completed",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T01:00:00.000Z"
    }
  ],
  "message": "Updated 3 orders to completed"
}
\`\`\`

## Server Control API

### Start/Stop WebSocket Server

Control the WebSocket server state.

\`\`\`http
POST /api/server
Content-Type: application/json
\`\`\`

**Request Body:**
\`\`\`json
{
  "action": "start"
}
\`\`\`

**Actions:**
- `start`: Start the WebSocket server
- `stop`: Stop the WebSocket server

**Response:**
\`\`\`json
{
  "success": true,
  "message": "WebSocket server started",
  "clients": 0
}
\`\`\`

### Get Server Status

Get current server status and connection information.

\`\`\`http
GET /api/server
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "running": true,
  "clients": 2
}
\`\`\`

## WebSocket Events

### Connection

Connect to the WebSocket server:

\`\`\`javascript
const ws = new WebSocket('ws://localhost:8080');
\`\`\`

### Events from Server

#### Initial Data

Sent immediately after connection:

\`\`\`json
{
  "type": "initial_data",
  "data": [
    {
      "id": 1,
      "customer_name": "John Doe",
      "product": "Laptop",
      "quantity": 1,
      "price": 999.99,
      "status": "pending",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
\`\`\`

#### Database Change

Sent when any database operation occurs:

\`\`\`json
{
  "type": "database_change",
  "data": {
    "operation": "INSERT",
    "table": "orders",
    "data": {
      "id": 2,
      "customer_name": "Jane Smith",
      "product": "Mouse",
      "quantity": 1,
      "price": 29.99,
      "status": "pending",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    },
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
\`\`\`

**Operations:**
- `INSERT`: New order created
- `UPDATE`: Order modified (includes `old_data` field)
- `DELETE`: Order deleted

## Error Responses

### 400 Bad Request

\`\`\`json
{
  "success": false,
  "message": "Missing required field: customer_name"
}
\`\`\`

### 404 Not Found

\`\`\`json
{
  "success": false,
  "message": "Order not found"
}
\`\`\`

### 500 Internal Server Error

\`\`\`json
{
  "success": false,
  "message": "Internal server error"
}
\`\`\`

## Rate Limiting

Currently no rate limiting is implemented. In production, consider implementing:

- API rate limiting (e.g., 100 requests per minute per IP)
- WebSocket connection limits
- Bulk operation size limits

## Examples

### JavaScript/Node.js

\`\`\`javascript
// Create an order
const response = await fetch('/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    customer_name: 'John Doe',
    product: 'Laptop',
    quantity: 1,
    price: 999.99,
    status: 'pending'
  })
});

const result = await response.json();
console.log(result);
\`\`\`

### cURL

\`\`\`bash
# Create an order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "John Doe",
    "product": "Laptop",
    "quantity": 1,
    "price": 999.99,
    "status": "pending"
  }'

# Get all orders
curl http://localhost:3000/api/orders

# Update order status
curl -X PUT http://localhost:3000/api/orders/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
\`\`\`

### Python

\`\`\`python
import requests
import json

# Create an order
url = 'http://localhost:3000/api/orders'
data = {
    'customer_name': 'John Doe',
    'product': 'Laptop',
    'quantity': 1,
    'price': 999.99,
    'status': 'pending'
}

response = requests.post(url, json=data)
result = response.json()
print(result)
