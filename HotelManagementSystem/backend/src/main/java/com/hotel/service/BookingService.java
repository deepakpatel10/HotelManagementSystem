package com.hotel.service;

import com.hotel.model.Booking;
import com.hotel.model.Guest;
import com.hotel.model.Room;
import com.hotel.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomService roomService;
    private final GuestService guestService;

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
    }

    public Booking createBooking(Long guestId, Long roomId, LocalDate checkIn,
                                  LocalDate checkOut, String specialRequests, Integer numGuests) {
        Guest guest = guestService.getGuestById(guestId);
        Room room = roomService.getRoomById(roomId);

        if (checkOut.isBefore(checkIn) || checkOut.isEqual(checkIn)) {
            throw new RuntimeException("Check-out date must be after check-in date");
        }

        List<Booking> conflicts = bookingRepository.findConflictingBookings(roomId, checkIn, checkOut);
        if (!conflicts.isEmpty()) {
            throw new RuntimeException("Room is not available for the selected dates");
        }

        long nights = ChronoUnit.DAYS.between(checkIn, checkOut);
        double total = room.getPricePerNight() * nights;

        Booking booking = Booking.builder()
                .guest(guest)
                .room(room)
                .checkInDate(checkIn)
                .checkOutDate(checkOut)
                .status(Booking.BookingStatus.CONFIRMED)
                .totalAmount(total)
                .specialRequests(specialRequests)
                .numGuests(numGuests != null ? numGuests : 1)
                .build();

        room.setStatus(Room.RoomStatus.RESERVED);
        roomService.updateRoomStatus(roomId, Room.RoomStatus.RESERVED);

        return bookingRepository.save(booking);
    }

    public Booking checkIn(Long id) {
        Booking booking = getBookingById(id);
        if (booking.getStatus() != Booking.BookingStatus.CONFIRMED) {
            throw new RuntimeException("Booking must be in CONFIRMED status to check in");
        }
        booking.setStatus(Booking.BookingStatus.CHECKED_IN);
        roomService.updateRoomStatus(booking.getRoom().getId(), Room.RoomStatus.OCCUPIED);
        return bookingRepository.save(booking);
    }

    public Booking checkOut(Long id) {
        Booking booking = getBookingById(id);
        if (booking.getStatus() != Booking.BookingStatus.CHECKED_IN) {
            throw new RuntimeException("Booking must be in CHECKED_IN status to check out");
        }
        booking.setStatus(Booking.BookingStatus.CHECKED_OUT);
        roomService.updateRoomStatus(booking.getRoom().getId(), Room.RoomStatus.AVAILABLE);
        return bookingRepository.save(booking);
    }

    public Booking cancelBooking(Long id) {
        Booking booking = getBookingById(id);
        if (booking.getStatus() == Booking.BookingStatus.CHECKED_OUT) {
            throw new RuntimeException("Cannot cancel a completed booking");
        }
        booking.setStatus(Booking.BookingStatus.CANCELLED);
        roomService.updateRoomStatus(booking.getRoom().getId(), Room.RoomStatus.AVAILABLE);
        return bookingRepository.save(booking);
    }

    public long countByStatus(Booking.BookingStatus status) {
        return bookingRepository.countByStatus(status);
    }

    public Double getTotalRevenue() {
        Double rev = bookingRepository.getTotalRevenue();
        return rev != null ? rev : 0.0;
    }

    public List<Booking> getBookingsByGuest(Long guestId) {
        return bookingRepository.findByGuestId(guestId);
    }
}
