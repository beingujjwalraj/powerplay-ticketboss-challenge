# 🎟️ TicketBoss - Full-Stack Event Ticketing API

This is a complete **full-stack solution** for the **Powerplay Backend Intern Coding Challenge**.

The project consists of:
- 🧠 A **Node.js (Express.js)** Backend API that provides all the required endpoints for event ticketing, featuring **Optimistic Concurrency Control**.  
- 💻 A **Frontend UI** (built with **HTML**, **Tailwind CSS**, and **Vanilla JavaScript**) that provides a user-friendly dashboard to interact with the API in real-time.

---

## 🚀 Live Demo & Usage



https://github.com/user-attachments/assets/de44c26e-2bba-462b-a2c4-5c33a12f79b7



This solution includes a **web interface**, so no external API client (like Postman or curl) is required for testing.

Once the server is running, open your browser and navigate to:

👉 [http://localhost:3000](http://localhost:3000)

You will see the **TicketBoss Dashboard**, where you can:
- View the real-time **event status** (total, available, and reserved seats).
- **Reserve tickets** using the “Reserve Tickets” form.
- See a list of all **current reservations**.
- **Cancel any reservation** by clicking the “Cancel” button.

---

## ⚙️ Setup and Installation

Follow these steps to run the application on your local machine.

### 1️⃣ Clone or Download the Project
```bash
git clone https://github.com/yourusername/ticketboss-fullstack.git
```
### 2️⃣ Navigate to the Project Directory
```bash
cd /path/to/ticketboss-fullstack
```
### 3️⃣ Install Dependencies

This will install all necessary dependencies (like express):
```bash
npm install
```
### 4️⃣ Run the Server

Start the Node.js server using the script defined in package.json:
```bash
npm start
```
- The server will be running and accessible at:
- 👉 http://localhost:3000

## 📚 API Documentation

The server exposes the following **JSON API endpoints** as required by the assignment.

---

### 1️⃣ Get Event Summary

Retrieves the current status of the event, including available seats, version, and a list of all current reservations.

**Method:** `GET`  
**Endpoint:** `/reservations/`

#### ✅ Success Response (200 OK)
```json
{
  "eventId": "node-meetup-2025",
  "name": "Node.js Meet-up",
  "totalSeats": 500,
  "availableSeats": 490,
  "version": 2,
  "reservationCount": 2,
  "currentReservations": [
    {
      "reservationId": "a1b2c3d4-...",
      "partnerId": "Partner-A",
      "seats": 7,
      "status": "confirmed"
    },
    {
      "reservationId": "e5f6g7h8-...",
      "partnerId": "Partner-B",
      "seats": 3,
      "status": "confirmed"
    }
  ]
}
```
### 2️⃣ Reserve Seats

Attempts to reserve one or more seats (maximum of 10).

**Method:** `POST`
**Endpoint:** `/reservations/`

### 📦 Request Body (JSON)
```json
{
  "partnerId": "abc-corp",
  "seats": 5
}
```
### ✅ Success Response (201 Created)
```json
{
  "reservationId": "f9a8b7c6-d5e4-f3g2-h1i0-j9k8l7m6n5",
  "partnerId": "abc-corp",
  "seats": 5,
  "status": "confirmed"
}
```
### ⚠️ Error Responses

409 Conflict
```json
{ "error": "Not enough seats left" }
```
### 400 bad request
```json
{ "error": "Seats must be a number between 1 and 10." }
```
### 3️⃣ Cancel Reservation

Cancels an existing reservation and returns the seats to the available pool.

**Method** : `DELETE`
**Endpoint**: `/reservations/:reservationId`

### 🔍 Example
```http
DELETE /reservations/f9a8b7c6-d5e4-f3g2-h1i0-j9k8l7m6n5
```
### ✅ Success Response

204 No Content
(An empty response indicating success)

### ⚠️ Error Response (404 Not Found)
``` json
{ "error": "Reservation not found or already cancelled" }
```
## 🧩 Technical Decisions

### 🧱 Backend Stack
- **Node.js + Express.js**  
  - Chosen per the problem statement’s guidelines (“standard Node.js project structure”).  
  - Lightweight, fast, and ideal for building JSON-based REST APIs.

### 🎨 Frontend Stack
- **HTML, Tailwind CSS, and Vanilla JavaScript**  
  - A simple frontend was built to provide a live demo of the API.  
  - **Tailwind CSS (via CDN):** Used for styling to create a modern, responsive UI without build steps.  
  - **Vanilla JS (app.js):** Handles API calls via `fetch`, demonstrating a full-stack decoupled architecture.

### 💾 Storage
- **In-Memory Storage**  
  - No persistent database was required.  
  - Data stored in JavaScript objects (`event`) and Maps (`reservations`).  
  - Server resets to the initial bootstrapped state upon restart.

### 🔐 Concurrency Control
- **Optimistic Concurrency Control (OCC)**  
  - Implemented via a `version` field on the event object.  
  - Every state change (reserve/cancel) increments this version number atomically.  
  - Prevents race conditions — if this were a real-world DB (PostgreSQL, MongoDB), an update would fail if the stored version didn’t match.  
  - Though Node.js is single-threaded, incrementing the version correctly demonstrates understanding of concurrency safety.

---

## 📁 Folder Structure

Below is the structure of the project:
```
ticketboss-fullstack/
│
├── public/                     # Frontend files served by Express
│   ├── index.html              # Main dashboard UI
│   ├── app.js                  # Frontend logic (fetch API calls)
│   └── styles.css              # Tailwind CSS (optional custom styles)
│
├── routes/
│   └── reservations.js         # Express routes for reservation endpoints
│
├── app.js                      # Main Express server setup
├── package.json                # Project dependencies and scripts
├── package-lock.json           # Dependency lock file
└── README.md                   # Documentation (this file)
```
### 🏁 Summary

- Full-Stack Implementation (Backend + Frontend)
- Real-Time Dashboard (No Postman Required)
- Clean and Modular Express.js Architecture
- Demonstrates Optimistic Concurrency Control
- Simple, Fast, and Easy to Run

### Author: Ujjwal Raj
### 📧 Developed for Powerplay Backend Intern Challenge 

