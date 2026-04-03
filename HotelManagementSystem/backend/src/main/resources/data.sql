-- Sample Rooms
INSERT INTO rooms (room_number, type, price_per_night, status, description, capacity) VALUES
('101', 'STANDARD', 89.00, 'AVAILABLE', 'Cozy standard room with garden view', 2),
('102', 'STANDARD', 89.00, 'AVAILABLE', 'Standard room with twin beds', 2),
('103', 'STANDARD', 89.00, 'OCCUPIED', 'Standard room with city view', 2),
('201', 'DELUXE', 149.00, 'AVAILABLE', 'Spacious deluxe room with balcony', 2),
('202', 'DELUXE', 149.00, 'AVAILABLE', 'Deluxe room with ocean view', 3),
('203', 'DELUXE', 149.00, 'MAINTENANCE', 'Deluxe room under renovation', 2),
('301', 'SUITE', 249.00, 'AVAILABLE', 'Luxury suite with living area', 4),
('302', 'SUITE', 249.00, 'OCCUPIED', 'Presidential suite with panoramic view', 4),
('401', 'PENTHOUSE', 499.00, 'AVAILABLE', 'Exclusive penthouse with private terrace', 6);

-- Sample Guests
INSERT INTO guests (first_name, last_name, email, phone, address, id_type, id_number) VALUES
('James', 'Harrison', 'james.harrison@email.com', '+1-555-0101', '123 Oak Street, New York, NY', 'PASSPORT', 'US123456'),
('Sofia', 'Martinez', 'sofia.martinez@email.com', '+1-555-0102', '456 Pine Ave, Los Angeles, CA', 'DRIVERS_LICENSE', 'CA789012'),
('Liam', 'Chen', 'liam.chen@email.com', '+1-555-0103', '789 Maple Dr, Chicago, IL', 'PASSPORT', 'CN345678'),
('Emma', 'Thompson', 'emma.thompson@email.com', '+1-555-0104', '321 Elm St, Houston, TX', 'NATIONAL_ID', 'TX901234'),
('Noah', 'Patel', 'noah.patel@email.com', '+1-555-0105', '654 Birch Ln, Phoenix, AZ', 'PASSPORT', 'IN567890');

-- Sample Bookings
INSERT INTO bookings (guest_id, room_id, check_in_date, check_out_date, status, total_amount, special_requests, num_guests) VALUES
(3, 3, '2025-04-01', '2025-04-05', 'CHECKED_IN', 356.00, 'Non-smoking room please', 1),
(4, 8, '2025-04-01', '2025-04-07', 'CHECKED_IN', 1494.00, 'Late checkout if possible', 2),
(1, 1, '2025-04-10', '2025-04-13', 'CONFIRMED', 267.00, '', 2),
(2, 4, '2025-04-12', '2025-04-15', 'CONFIRMED', 447.00, 'Extra pillows needed', 1),
(5, 7, '2025-04-08', '2025-04-11', 'CONFIRMED', 747.00, 'Airport transfer required', 3);
