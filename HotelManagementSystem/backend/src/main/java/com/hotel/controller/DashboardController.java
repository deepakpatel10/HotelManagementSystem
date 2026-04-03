package com.hotel.controller;

import com.hotel.model.Booking;
import com.hotel.model.Room;
import com.hotel.service.BookingService;
import com.hotel.service.GuestService;
import com.hotel.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final RoomService roomService;
    private final GuestService guestService;
    private final BookingService bookingService;

    @GetMapping("/stats")
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();

        long totalRooms = roomService.getTotalRooms();
        long availableRooms = roomService.countByStatus(Room.RoomStatus.AVAILABLE);
        long occupiedRooms = roomService.countByStatus(Room.RoomStatus.OCCUPIED);
        long maintenanceRooms = roomService.countByStatus(Room.RoomStatus.MAINTENANCE);

        stats.put("totalRooms", totalRooms);
        stats.put("availableRooms", availableRooms);
        stats.put("occupiedRooms", occupiedRooms);
        stats.put("maintenanceRooms", maintenanceRooms);
        stats.put("occupancyRate", totalRooms > 0 ? Math.round((double) occupiedRooms / totalRooms * 100) : 0);

        stats.put("totalGuests", guestService.getTotalGuests());

        stats.put("totalBookings", bookingService.countByStatus(Booking.BookingStatus.CONFIRMED)
                + bookingService.countByStatus(Booking.BookingStatus.CHECKED_IN)
                + bookingService.countByStatus(Booking.BookingStatus.CHECKED_OUT));
        stats.put("confirmedBookings", bookingService.countByStatus(Booking.BookingStatus.CONFIRMED));
        stats.put("checkedInBookings", bookingService.countByStatus(Booking.BookingStatus.CHECKED_IN));
        stats.put("totalRevenue", bookingService.getTotalRevenue());

        return stats;
    }
}
