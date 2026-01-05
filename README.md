# Booking Dashboard Mini-Product 🚀

A robust, full-stack MERN-style application (Fastify, MongoDB, React) for managing booking appointments. This project demonstrates clean architecture, RESTful API design with Swagger documentation, and a modern, responsive UI.

## 🌟 Features

-   **Dashboard Overview**: View key statistics and a responsive grid of bookings.
-   **CRUD Operations**: Create, Read, Update, and Delete bookings seamlessly.
-   **Modern UI**: Built with React and Tailwind CSS, featuring a clean, card-based layout.
-   **Interactive Forms**: Responsive forms for adding and editing bookings with validation.
-   **Safety First**: Custom confirmation modals for critical actions like deletion.
-   **API Documentation**: Comprehensive Swagger/OpenAPI documentation for backend endpoints.

## 🛠️ Tech Stack

### Backend
-   **Runtime**: Node.js
-   **Framework**: Fastify (v5)
-   **Database**: MongoDB with Mongoose
-   **Docs**: Swagger (OpenAPI 3.0)
-   **Architecture**: Clean Architecture (Controllers, Routes, Plugins, Models)

### Frontend
-   **Framework**: React (Vite)
-   **Styling**: Tailwind CSS
-   **Icons**: Lucide React
-   **HTTP Client**: Axios

## 📂 Project Structure

```
Assingment/
├── Backend/        # Fastify Server & API
│   ├── src/
│   │   ├── config/      # Env variables
│   │   ├── controllers/ # Logic
│   │   ├── models/      # Mongoose Schemas
│   │   ├── plugins/     # DB & Core Plugins
│   │   └── routes/      # API Routes
├── Frontend/       # React Application
│   ├── src/
│   │   ├── components/  # Reusable UI Components
│   │   └── pages/       # Page Views
└── Images/         # Screenshots for Documentation
```

## 🚀 Getting Started

### Prerequisites
-   Node.js (v18+ recommended)
-   MongoDB (Local or Atlas URI)

### 1. Backend Setup
1.  Navigate to the `Backend` directory:
    ```bash
    cd Backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `Backend` root:
    ```env
    PORT=3001
    MONGO_URI=mongodb://localhost:27017/booking-dashboard
    ```
4.  Start the server:
    ```bash
    npm start
    ```
    *Server runs at `http://localhost:3001`*
    *Swagger Docs at `http://localhost:3001/docs`*

### 2. Frontend Setup
1.  Navigate to the `Frontend` directory:
    ```bash
    cd Frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    *App runs at `http://localhost:5173` (typically)*

## 📸 Screenshots

### Dashboard Overview
![Dashboard Overview](./Images/dashboard.png)

### Add / Edit Booking Form
![Booking Form](./Images/form.png)

### Delete Confirmation
![Delete Confirmation](./Images/deleteMessage.png)

### Swagger API Documentation
![Swagger Docs](./Images/Swagger.png)

## 📄 License
This project is open-source and available for educational purposes.
