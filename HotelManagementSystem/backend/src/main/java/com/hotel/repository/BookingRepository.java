package com.hotel.repository;

import com.hotel.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByStatus(Booking.BookingStatus status);
    List<Booking> findByGuestId(Long guestId);
    List<Booking> findByRoomId(Long roomId);
    long countByStatus(Booking.BookingStatus status);

    @Query("SELECT SUM(b.totalAmount) FROM Booking b WHERE b.status != 'CANCELLED'")
    Double getTotalRevenue();

    @Query("SELECT b FROM Booking b WHERE b.room.id = :roomId AND b.status NOT IN ('CANCELLED', 'CHECKED_OUT') " +
           "AND ((b.checkInDate <= :checkOut) AND (b.checkOutDate >= :checkIn))")
    List<Booking> findConflictingBookings(Long roomId, LocalDate checkIn, LocalDate checkOut);

    List<Booking> findByCheckInDateBetween(LocalDate start, LocalDate end);
}
