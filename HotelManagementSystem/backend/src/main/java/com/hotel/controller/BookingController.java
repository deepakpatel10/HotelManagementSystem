package com.hotel.controller;

import com.hotel.model.Booking;
import com.hotel.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.getBookingById(id));
    }

    @GetMapping("/guest/{guestId}")
    public List<Booking> getBookingsByGuest(@PathVariable Long guestId) {
        return bookingService.getBookingsByGuest(guestId);
    }

    @PostMapping
    public ResponseEntity<Booking> createBooking(@RequestBody Map<String, Object> body) {
        Long guestId = Long.parseLong(body.get("guestId").toString());
        Long roomId = Long.parseLong(body.get("roomId").toString());
        LocalDate checkIn = LocalDate.parse(body.get("checkInDate").toString());
        LocalDate checkOut = LocalDate.parse(body.get("checkOutDate").toString());
        String specialRequests = body.getOrDefault("specialRequests", "").toString();
        Integer numGuests = body.containsKey("numGuests") ? Integer.parseInt(body.get("numGuests").toString()) : 1;

        return ResponseEntity.ok(bookingService.createBooking(guestId, roomId, checkIn, checkOut, specialRequests, numGuests));
    }

    @PatchMapping("/{id}/checkin")
    public ResponseEntity<Booking> checkIn(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.checkIn(id));
    }

    @PatchMapping("/{id}/checkout")
    public ResponseEntity<Booking> checkOut(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.checkOut(id));
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<Booking> cancelBooking(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.cancelBooking(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id) {
        bookingService.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }
}
