# 🍔 Online Food Delivery Application
**Full Stack Web App — Spring Boot + React + MySQL**

---

## 📋 Project Overview
A complete Online Food Delivery platform with customer ordering, restaurant browsing, cart management, JWT authentication, and an admin dashboard.

## 🛠️ Tech Stack
| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Backend    | Spring Boot 3.3, Spring Security, JWT, JPA    |
| Frontend   | React 18, React Router v6, Axios, Vite        |
| Database   | MySQL 8.x                                     |
| Build Tool | Maven (backend), npm (frontend)               |

---

## 📁 Project Structure
```
online-food-delivery/
├── backend/          ← Spring Boot project
└── frontend/         ← React (Vite) project
```

---

## ⚙️ SETUP INSTRUCTIONS (Step-by-Step)

### STEP 1 — Prerequisites
Make sure the following are installed on your machine:
- ✅ Java 17+ (check: `java -version`)
- ✅ Maven 3.8+ (check: `mvn -version`)
- ✅ Node.js 18+ (check: `node -v`)
- ✅ npm 9+ (check: `npm -v`)
- ✅ MySQL 8.x running locally

---

### STEP 2 — Database Setup
1. Open MySQL Workbench or terminal
2. Login: `mysql -u root -p`
3. Run:
   ```sql
   CREATE DATABASE IF NOT EXISTS food_delivery_db;
   ```
4. That's it — tables are auto-created by Hibernate on first run.

---

### STEP 3 — Configure Database Credentials
Open the file:
```
backend/src/main/resources/application.properties
```
Update these two lines with YOUR MySQL credentials:
```properties
spring.datasource.username=root
spring.datasource.password=root
```

---

### STEP 4 — Run the Backend
Open a terminal in the `backend/` folder:
```bash
cd backend
mvn clean install -DskipTests
mvn spring-boot:run
```
✅ Backend starts at: **http://localhost:8080**
✅ Swagger UI at: **http://localhost:8080/swagger-ui.html**

> On first run, the app auto-seeds the database with:
> - 4 restaurants (Biryani House, Pizza Planet, Burger Barn, South Indian Delight)
> - 20 menu items across all restaurants
> - Admin user: **admin@fooddelivery.com / admin123**
> - Customer user: **rahul@example.com / password123**

---

### STEP 5 — Run the Frontend
Open a NEW terminal in the `frontend/` folder:
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend starts at: **http://localhost:5173**

---

### STEP 6 — Open the App
Open your browser and go to: **http://localhost:5173**

---

## 🔐 Login Credentials

| Role     | Email                      | Password     |
|----------|----------------------------|--------------|
| Admin    | admin@fooddelivery.com     | admin123     |
| Customer | rahul@example.com          | password123  |

---

## ✨ Features

### Customer Features
- 🔐 Register / Login with JWT authentication
- 🏪 Browse all restaurants with search & filter
- 🍕 View full menu by restaurant with categories
- 🛒 Add items to cart (smart restaurant-switch warning)
- 💳 Place orders with multiple payment method options
- 📦 Order history with status tracking
- 🛵 Real-time order tracking with visual step-by-step progress

### Admin Features
- 📊 Dashboard with stats (total orders, revenue, pending orders)
- 📦 View & update all order statuses
- 🏪 View all restaurants
- 🔗 Access via Swagger UI for full API testing

---

## 📡 Key API Endpoints

| Method | Endpoint                        | Access  | Description              |
|--------|---------------------------------|---------|--------------------------|
| POST   | /api/auth/login                 | Public  | Login                    |
| POST   | /api/auth/register              | Public  | Register                 |
| GET    | /api/restaurants                | Public  | All restaurants          |
| GET    | /api/restaurants/search?keyword | Public  | Search restaurants       |
| GET    | /api/menu-items/restaurant/{id} | Public  | Menu for restaurant      |
| POST   | /api/orders                     | Auth    | Place order              |
| GET    | /api/orders/my-orders           | Auth    | Customer's orders        |
| GET    | /api/orders/track/{orderNum}    | Public  | Track order              |
| PATCH  | /api/orders/{id}/cancel         | Auth    | Cancel order             |
| GET    | /api/admin/orders               | Admin   | All orders               |
| PATCH  | /api/admin/orders/{id}/status   | Admin   | Update order status      |

---

## 🧱 Architecture
```
React Frontend
     │  Axios HTTP (JSON)
     ▼
Spring Boot Controllers
     │
Spring Boot Services (Business Logic)
     │
Spring Data JPA Repositories
     │
MySQL Database
```

---

## 🗃️ Database Schema (Entities)
- **users** — customers, admins
- **restaurants** — restaurant details
- **menu_items** — food items linked to restaurants
- **orders** — order header with status, totals
- **order_items** — line items per order

---

## 🐞 Troubleshooting

| Problem | Solution |
|---------|----------|
| `Access denied for user 'root'@'localhost'` | Update DB credentials in `application.properties` |
| `Unknown database 'food_delivery_db'` | Run `CREATE DATABASE food_delivery_db;` in MySQL |
| Port 8080 already in use | Kill the process or change `server.port` in `application.properties` |
| Port 5173 already in use | Vite will auto-select next available port |
| CORS error in browser | Ensure backend is running on port 8080 |
| `npm install` fails | Make sure Node.js 18+ is installed |

---

*Built as part of Full Stack Java Project — Spring Boot + React + MySQL*
