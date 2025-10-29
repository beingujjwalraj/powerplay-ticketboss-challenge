// This file runs in the browser
// It connects the HTML elements to the backend API

document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Element References ---
    const eventNameEl = document.getElementById('eventName');
    const totalSeatsEl = document.getElementById('totalSeats');
    const availableSeatsEl = document.getElementById('availableSeats');
    const reservationCountEl = document.getElementById('reservationCount');
    const reserveForm = document.getElementById('reserve-form');
    const reservationsListEl = document.getElementById('reservations-list');
    const noReservationsEl = document.getElementById('no-reservations');
    const messageArea = document.getElementById('message-area');

    // --- State & API ---
    const API_URL = '/reservations/'; // Same origin, so just the path works

    /**
     * Fetches the latest event summary from the server and updates the UI.
     */
    async function fetchEventSummary() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Failed to fetch event data.');
            }
            const data = await response.json();
            
            // Update the dashboard
            eventNameEl.textContent = data.name;
            totalSeatsEl.textContent = data.totalSeats;
            availableSeatsEl.textContent = data.availableSeats;
            reservationCountEl.textContent = data.reservationCount;

            // Update the reservations list
            renderReservations(data.currentReservations);

        } catch (error) {
            console.error(error);
            showMessage('error', 'Could not load event data. Please refresh.');
        }
    }

    /**
     * Renders the list of current reservations.
     * @param {Array} reservations - An array of reservation objects
     */
    function renderReservations(reservations) {
        // Clear the current list
        reservationsListEl.innerHTML = '';

        if (reservations.length === 0) {
            reservationsListEl.appendChild(noReservationsEl); // Show the 'no reservations' message
        } else {
            reservations.forEach(res => {
                const li = document.createElement('li');
                li.className = 'p-4 flex justify-between items-center';
                li.innerHTML = `
                    <div>
                        <p class="font-medium text-gray-900">${res.partnerId}</p>
                        <p class="text-sm text-gray-500">Seats: ${res.seats}</p>
                    </div>
                    <button data-id="${res.reservationId}"
                        class="cancel-btn text-sm font-medium text-red-600 hover:text-red-500">
                        Cancel
                    </button>
                `;
                reservationsListEl.appendChild(li);
            });
        }
    }

    /**
     * Handles the submission of the reservation form.
     */
    async function handleReservation(e) {
        e.preventDefault(); // Prevent default form submission
        
        const partnerId = reserveForm.partnerId.value;
        const seats = reserveForm.seats.value;

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    partnerId: partnerId,
                    seats: parseInt(seats, 10)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                // Handle errors from the server (like 400 or 409)
                throw new Error(data.error || 'Reservation failed.');
            }

            // Success!
            showMessage('success', `Reservation confirmed for ${data.seats} seats!`);
            reserveForm.reset(); // Clear the form
            fetchEventSummary(); // Refresh the dashboard

        } catch (error) {
            console.error(error);
            showMessage('error', error.message);
        }
    }

    /**
     * Handles clicking the "Cancel" button on a reservation.
     */
    async function handleCancel(e) {
        // Use event delegation to catch clicks on cancel buttons
        if (!e.target.classList.contains('cancel-btn')) {
            return;
        }

        const reservationId = e.target.dataset.id;
        
        // Don't use confirm, just go ahead
        // if (!confirm('Are you sure you want to cancel this reservation?')) {
        //     return;
        // }

        try {
            const response = await fetch(`${API_URL}${reservationId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                // 404 Not Found
                const data = await response.json();
                throw new Error(data.error || 'Failed to cancel.');
            }

            // Success (204 No Content)
            showMessage('success', 'Reservation cancelled.');
            fetchEventSummary(); // Refresh the dashboard

        } catch (error) {
            console.error(error);
            showMessage('error', error.message);
        }
    }

    /**
     * Displays a temporary message to the user.
     * @param {'success' | 'error'} type - The type of message.
     * @param {string} text - The text to display.
     */
    function showMessage(type, text) {
        messageArea.innerHTML = ''; // Clear previous message
        
        const messageEl = document.createElement('div');
        messageEl.textContent = text;
        messageEl.className = 'message-popup p-3 rounded-md text-sm font-medium';
        
        if (type === 'success') {
            messageEl.classList.add('bg-green-100', 'text-green-800');
        } else {
            messageEl.classList.add('bg-red-100', 'text-red-800');
        }
        
        messageArea.appendChild(messageEl);

        // Remove the message after 3 seconds
        setTimeout(() => {
            messageArea.innerHTML = '';
        }, 3000);
    }

    // --- Initial Load & Event Listeners ---
    
    // Fetch data on page load
    fetchEventSummary();

    // Listen for form submissions
    reserveForm.addEventListener('submit', handleReservation);

    // Listen for clicks on the reservations list (for cancelling)
    reservationsListEl.addEventListener('click', handleCancel);

});
