# Real-time Database Change Notification System

A comprehensive real-time system that automatically notifies clients when database changes occur, built with Next.js, WebSockets, and TypeScript.

## 🚀 Features

- **Real-time Notifications**: Instant WebSocket-based notifications for database changes
- **Order Management**: Complete CRUD operations for order management
- **Live Dashboard**: Professional monitoring interface with real-time updates
- **Connection Monitoring**: Track WebSocket connections and server status
- **Bulk Operations**: Support for bulk order creation and status updates
- **Statistics API**: Comprehensive analytics and reporting endpoints
- **Auto-reconnection**: Robust WebSocket client with automatic reconnection
- **File Persistence**: In-memory database with JSON file persistence

## 🏗️ Architecture

### System Components

1. **Database Layer** (`lib/database.ts`)
   - In-memory database with file persistence
   - Event-driven change detection using EventEmitter
   - Automatic JSON file backup and restore

2. **WebSocket Server** (`lib/websocket-server.ts`)
   - Real-time notification broadcasting
   - Client connection management
   - Automatic reconnection handling

3. **REST API** (`app/api/`)
   - Complete CRUD operations for orders
   - Server control endpoints
   - Statistics and analytics
   - Bulk operations support

4. **Client Interface** (`app/page.tsx`, `components/`)
   - Real-time dashboard with live updates
   - Order management interface
   - Connection status monitoring
   - Notification center

### Data Flow

\`\`\`
Database Change → EventEmitter → WebSocket Server → Connected Clients
     ↓
File Persistence
\`\`\`

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   \`\`\`bash
   # If using git
   git clone <repository-url>
   cd realtime-db-system
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Start the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Access the application**
   - Open http://localhost:3000 in your browser
   - The dashboard will load with the real-time interface

### First Time Setup

1. **Seed the database** (optional)
   \`\`\`bash
   # Run the seeding script to add sample data
   npm run seed
   \`\`\`

2. **Start the WebSocket server**
   - Click "Start Server" in the dashboard
   - Or use the API endpoint: `POST /api/server` with `{"action": "start"}`

3. **Verify connection**
   - Check the connection status in the dashboard
   - You should see "WebSocket: Connected" and "Server: Running"

## 📚 API Documentation

### Order Management

#### Get All Orders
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

#### Create Order
\`\`\`http
POST /api/orders
Content-Type: application/json

{
  "customer_name": "Jane Smith",
  "product": "Mouse",
  "quantity": 2,
  "price": 29.99,
  "status": "pending"
}
\`\`\`

#### Update Order
\`\`\`http
PUT /api/orders/{id}
Content-Type: application/json

{
  "status": "completed"
}
\`\`\`

#### Delete Order
\`\`\`http
DELETE /api/orders/{id}
\`\`\`

#### Get Orders by Status
\`\`\`http
GET /api/orders/status/{status}
\`\`\`

### Statistics

#### Get Database Statistics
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
    "recent_orders": [...]
  }
}
\`\`\`

### Bulk Operations

#### Bulk Create Orders
\`\`\`http
POST /api/bulk
Content-Type: application/json

{
  "operation": "create_multiple",
  "data": [
    {
      "customer_name": "Customer 1",
      "product": "Product 1",
      "quantity": 1,
      "price": 99.99,
      "status": "pending"
    }
  ]
}
\`\`\`

#### Bulk Update Status
\`\`\`http
POST /api/bulk
Content-Type: application/json

{
  "operation": "update_status",
  "data": {
    "order_ids": [1, 2, 3],
    "new_status": "completed"
  }
}
\`\`\`

### Server Control

#### Start/Stop WebSocket Server
\`\`\`http
POST /api/server
Content-Type: application/json

{
  "action": "start" // or "stop"
}
\`\`\`

#### Get Server Status
\`\`\`http
GET /api/server
\`\`\`

## 🔌 WebSocket Events

### Client → Server
The WebSocket connection is primarily for receiving real-time updates. No client-to-server messages are currently implemented.

### Server → Client

#### Initial Data
Sent when a client first connects:
\`\`\`json
{
  "type": "initial_data",
  "data": [/* array of orders */]
}
\`\`\`

#### Database Changes
Sent when any database operation occurs:
\`\`\`json
{
  "type": "database_change",
  "data": {
    "operation": "INSERT|UPDATE|DELETE",
    "table": "orders",
    "data": {/* order object */},
    "old_data": {/* previous order state (UPDATE only) */},
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
\`\`\`

## 🧪 Testing

### Manual Testing

1. **Open the dashboard** at http://localhost:3000
2. **Start the WebSocket server** using the "Start Server" button
3. **Create, update, or delete orders** using the interface
4. **Observe real-time notifications** in the notification center
5. **Check connection status** in the sidebar

### API Testing

Run the automated API test script:
\`\`\`bash
npm run test-api
\`\`\`

This will test all endpoints and operations.

### Testing Real-time Features

1. **Open multiple browser tabs** to the dashboard
2. **Make changes in one tab** (create/update/delete orders)
3. **Verify updates appear instantly** in all other tabs
4. **Check notification center** for change events

## 🔧 Configuration

### WebSocket Server

Default configuration in `lib/websocket-server.ts`:
- **Port**: 8080
- **Max Reconnection Attempts**: 5
- **Reconnection Delay**: 1000ms (exponential backoff)

### Database

Configuration in `lib/database.ts`:
- **Data File**: `data/orders.json`
- **Auto-save**: On every change
- **Event Emission**: All CRUD operations

### Client

Configuration in `lib/websocket-client.ts`:
- **WebSocket URL**: `ws://localhost:8080`
- **Auto-reconnection**: Enabled
- **Connection Timeout**: 5 seconds

## 🚨 Troubleshooting

### Common Issues

#### WebSocket Connection Failed
- **Cause**: WebSocket server not started
- **Solution**: Click "Start Server" in the dashboard or call `POST /api/server`

#### No Real-time Updates
- **Cause**: WebSocket disconnected
- **Solution**: Check connection status, restart server if needed

#### Data Not Persisting
- **Cause**: File system permissions or disk space
- **Solution**: Check `data/` directory permissions and available disk space

#### Port Already in Use
- **Cause**: Another process using port 8080
- **Solution**: Change port in `lib/websocket-server.ts` or kill the conflicting process

### Debug Mode

Enable debug logging by checking browser console for `[v0]` prefixed messages.

## 📁 Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── orders/          # Order CRUD endpoints
│   │   ├── server/          # WebSocket server control
│   │   ├── stats/           # Statistics endpoint
│   │   └── bulk/            # Bulk operations
│   ├── globals.css          # Styling and design tokens
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main dashboard
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── connection-status.tsx
│   ├── notification-center.tsx
│   ├── orders-table.tsx
│   └── server-controls.tsx
├── lib/
│   ├── database.ts          # Database layer
│   ├── websocket-server.ts  # WebSocket server
│   ├── websocket-client.ts  # WebSocket client
│   └── api-client.ts        # API helper functions
├── scripts/
│   ├── seed-database.ts     # Database seeding
│   └── test-api.ts          # API testing
└── data/
    └── orders.json          # Persistent data storage
\`\`\`

## 🎯 Interview Assignment Requirements

This system fulfills all the requirements from the interview assignment:

✅ **Database Change Detection**: Implemented using EventEmitter pattern  
✅ **Real-time Client Notifications**: WebSocket-based instant notifications  
✅ **No Polling**: Pure event-driven architecture  
✅ **Backend Service**: Complete REST API with WebSocket server  
✅ **Simple Client**: Professional dashboard with real-time updates  
✅ **Order Management**: Full CRUD operations for orders table  

### Additional Features Beyond Requirements

- Professional UI with real-time dashboard
- Bulk operations support
- Statistics and analytics
- Connection monitoring
- Auto-reconnection
- File persistence
- Comprehensive API documentation
- Testing utilities

## 🔮 Future Enhancements

- Database integration (PostgreSQL, MySQL)
- User authentication and authorization
- Rate limiting and security features
- Horizontal scaling with Redis pub/sub
- Mobile-responsive design improvements
- Advanced filtering and search
- Export functionality
- Audit logging
