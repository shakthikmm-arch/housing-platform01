package com.housing.platform.controller;

import com.housing.platform.entity.Booking;
import com.housing.platform.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        booking.setStatus(Booking.BookingStatus.PENDING);
        return bookingRepository.save(booking);
    }

    @GetMapping("/seeker/{id}")
    public List<Booking> getSeekerBookings(@PathVariable Long id) {
        return bookingRepository.findAll(); 
    }

    @GetMapping("/owner/{id}")
    public List<Booking> getOwnerBookings(@PathVariable Long id) {
        return bookingRepository.findAll(); // In real app, filter by owner
    }

    @PatchMapping("/{id}/status")
    public Booking updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Booking booking = bookingRepository.findById(id).orElseThrow();
        booking.setStatus(Booking.BookingStatus.valueOf(payload.get("status")));
        return bookingRepository.save(booking);
    }
}
