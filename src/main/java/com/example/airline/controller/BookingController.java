package com.example.airline.controller;

import com.example.airline.dto.BookingRequest;
import com.example.airline.entity.Booking;
import com.example.airline.entity.Flight;
import com.example.airline.entity.Passenger;
import com.example.airline.repository.BookingRepository;
import com.example.airline.repository.FlightRepository;
import com.example.airline.repository.PassengerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private PassengerRepository passengerRepository;

    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody BookingRequest request) {
        Flight flight = flightRepository.findById(request.getFlightId()).orElse(null);
        Passenger passenger = passengerRepository.findById(request.getPassengerId()).orElse(null);

        if (flight == null || passenger == null) {
            return ResponseEntity.badRequest().body("Invalid flight or passenger ID");
        }

        Booking booking = new Booking();
        booking.setFlight(flight);
        booking.setPassenger(passenger);

        return ResponseEntity.ok(bookingRepository.save(booking));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        return bookingRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
