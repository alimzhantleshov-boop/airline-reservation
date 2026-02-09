const API_BASE = '/api'; // Relative path, served by the same backend

document.addEventListener('DOMContentLoaded', () => {
    // These functions perform GET requests to fetch data from the server
    loadFlights();
    loadPassengers();

    document.getElementById('flight-form').addEventListener('submit', createFlight);
    document.getElementById('passenger-form').addEventListener('submit', createPassenger);
    document.getElementById('booking-form').addEventListener('submit', createBooking);
});

async function loadFlights() {
    // GET Request: Fetches the list of flights from the server (JSON)
    const res = await fetch(`${API_BASE}/flights`);
    const flights = await res.json();

    const flightList = document.getElementById('flight-list');
    const bookingSelect = document.getElementById('booking-flight-select');

    flightList.innerHTML = '';
    bookingSelect.innerHTML = '<option value="" disabled selected>Select Flight</option>';

    flights.forEach(flight => {
        // Add to list
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <strong>${flight.flightNumber}</strong><br>
            ${flight.origin} -> ${flight.destination}<br>
            $${flight.price}
        `;
        flightList.appendChild(card);

        // Add to select dropdown
        const option = document.createElement('option');
        option.value = flight.id;
        option.textContent = `${flight.flightNumber} (${flight.origin}->${flight.destination})`;
        bookingSelect.appendChild(option);
    });
}

async function loadPassengers() {
    // GET Request: Fetches the list of passengers from the server (JSON)
    const res = await fetch(`${API_BASE}/passengers`);
    const passengers = await res.json();

    const passengerList = document.getElementById('passenger-list');
    const bookingSelect = document.getElementById('booking-passenger-select');

    passengerList.innerHTML = '';
    bookingSelect.innerHTML = '<option value="" disabled selected>Select Passenger</option>';

    passengers.forEach(p => {
        // Add to list
        const item = document.createElement('div');
        item.className = 'list-item';
        item.textContent = `${p.firstName} ${p.lastName} (${p.email})`;
        passengerList.appendChild(item);

        // Add to select dropdown
        const option = document.createElement('option');
        option.value = p.id;
        option.textContent = `${p.firstName} ${p.lastName}`;
        bookingSelect.appendChild(option);
    });
}

async function createFlight(e) {
    e.preventDefault();
    const data = {
        flightNumber: document.getElementById('flightNumber').value,
        origin: document.getElementById('origin').value,
        destination: document.getElementById('destination').value,
        price: parseFloat(document.getElementById('price').value)
    };

    const res = await fetch(`${API_BASE}/flights`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (res.ok) {
        document.getElementById('flight-form').reset();
        loadFlights();
    } else {
        alert('Failed to create flight');
    }
}

async function createPassenger(e) {
    e.preventDefault();
    const data = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value
    };

    const res = await fetch(`${API_BASE}/passengers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (res.ok) {
        document.getElementById('passenger-form').reset();
        loadPassengers();
    } else {
        alert('Failed to create passenger');
    }
}

async function createBooking(e) {
    e.preventDefault();
    const data = {
        flightId: document.getElementById('booking-flight-select').value,
        passengerId: document.getElementById('booking-passenger-select').value
    };

    const res = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    const msg = document.getElementById('booking-message');
    if (res.ok) {
        msg.textContent = 'Booking successful!';
        msg.style.color = 'green';
    } else {
        msg.textContent = 'Booking failed.';
        msg.style.color = 'red';
    }
}
