import express from 'express';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';

// --- Application Setup ---

// ES Module equivalent for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// --- NEW: Serve Static Frontend Files ---
// This tells Express to serve all files from the 'public' folder
// at the root URL (e.g., http://localhost:3000/
app.use(express.static(path.join(__dirname, 'public')));


// --- In-Memory Database & Seed Data ---
// (This is the same as before)

let event = {
  "eventId": "node-meetup-2025",
  "name": "Node.js Meet-up",
  "totalSeats": 500,
  "availableSeats": 500,
  "version": 0 // Initial version
};

let reservations = new Map();

// --- API Endpoints ---
// (This is the same as before, no changes needed)

/**
 * GET /reservations/
 * Retrieves a summary of the event.
 */
app.get('/reservations/', (req, res) => {
  const reservationCount = reservations.size;
  
  // We'll also send back a list of current reservations
  // to make the frontend easier to build
  const currentReservations = Array.from(reservations.values());
  
  res.status(200).json({
    ...event,
    reservationCount,
    currentReservations // Sending this to the frontend
  });
});

/**
 * POST /reservations/
 * Attempts to reserve a number of seats.
 */
app.post('/reservations/', (req, res) => {
  const { partnerId, seats } = req.body;

  // --- 1. Validation ---
  if (!partnerId || !seats) {
    return res.status(400).json({ error: "Missing required fields: partnerId and seats." });
  }

  const requestedSeats = parseInt(seats, 10);

  if (isNaN(requestedSeats) || requestedSeats <= 0 || requestedSeats > 10) {
    return res.status(400).json({ error: "Seats must be a number between 1 and 10." });
  }

  // --- 2. Business Logic & Concurrency Check ---
  if (requestedSeats > event.availableSeats) {
    return res.status(409).json({ error: "Not enough seats left" });
  }

  // --- 3. State Update (The "Transaction") ---
  event.availableSeats -= requestedSeats;
  event.version += 1; // Increment version on successful write

  const reservationId = crypto.randomUUID();
  const newReservation = {
    reservationId: reservationId,
    partnerId: partnerId,
    seats: requestedSeats,
    status: "confirmed"
  };

  reservations.set(reservationId, newReservation);

  // --- 4. Success Response ---
  console.log(`Reservation Confirmed: ${reservationId} for ${requestedSeats} seats. Seats left: ${event.availableSeats}`);
  res.status(201).json(newReservation);
});

/**
 * DELETE /reservations/:reservationId
 * Cancels a reservation.
 */
app.delete('/reservations/:reservationId', (req, res) => {
  const { reservationId } = req.params;

  // --- 1. Find Reservation ---
  const reservation = reservations.get(reservationId);

  // --- 2. Validation ---
  if (!reservation) {
    return res.status(404).json({ error: "Reservation not found or already cancelled" });
  }

  // --- 3. State Update ---
  event.availableSeats += reservation.seats;
  event.version += 1; // Increment version on successful write

  // Remove the reservation
  reservations.delete(reservationId);

  // --- 4. Success Response ---
  console.log(`Reservation Cancelled: ${reservationId}. Seats restored: ${reservation.seats}. Seats left: ${event.availableSeats}`);
  res.status(204).send(); // 204 No Content
});

// --- Server Start ---

app.listen(PORT, () => {
  console.log(`TicketBoss Full-Stack App listening on http://localhost:${PORT}`);
  console.log("...serving API and frontend.");
  console.log("Event bootstrapped:", event);
});

