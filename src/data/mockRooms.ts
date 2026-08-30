import { HotelRoom } from '../types';

export const INITIAL_ROOMS: HotelRoom[] = [
  // FLOOR 1
  { id: 'room-101', roomNumber: '101', floor: 1, roomType: 'DELUXE', status: 'OCCUPIED', currentGuestName: 'Ananya Roy', currentGuestPhone: '+91 98201 11201', checkInDate: '2026-08-29', checkOutDate: '2026-09-02', qrCodeId: 'QR-ROOM-101' },
  { id: 'room-102', roomNumber: '102', floor: 1, roomType: 'DELUXE', status: 'AVAILABLE', qrCodeId: 'QR-ROOM-102' },
  { id: 'room-103', roomNumber: '103', floor: 1, roomType: 'DELUXE', status: 'OCCUPIED', currentGuestName: 'Vikram Mehta', currentGuestPhone: '+91 98201 11203', checkInDate: '2026-08-30', checkOutDate: '2026-09-03', qrCodeId: 'QR-ROOM-103' },
  { id: 'room-104', roomNumber: '104', floor: 1, roomType: 'PREMIUM_KING', status: 'OCCUPIED', currentGuestName: 'Pooja Iyer', currentGuestPhone: '+91 98201 11204', checkInDate: '2026-08-28', checkOutDate: '2026-08-31', qrCodeId: 'QR-ROOM-104' },
  { id: 'room-105', roomNumber: '105', floor: 1, roomType: 'PREMIUM_KING', status: 'CLEANING', qrCodeId: 'QR-ROOM-105' },
  { id: 'room-106', roomNumber: '106', floor: 1, roomType: 'DELUXE', status: 'OCCUPIED', currentGuestName: 'Karan Malhotra', currentGuestPhone: '+91 98201 11206', checkInDate: '2026-08-27', checkOutDate: '2026-09-01', qrCodeId: 'QR-ROOM-106' },
  { id: 'room-107', roomNumber: '107', floor: 1, roomType: 'DELUXE', status: 'MAINTENANCE', qrCodeId: 'QR-ROOM-107' },
  { id: 'room-108', roomNumber: '108', floor: 1, roomType: 'SUITE', status: 'OCCUPIED', currentGuestName: 'Sanjay Deshmukh', currentGuestPhone: '+91 98201 11208', checkInDate: '2026-08-30', checkOutDate: '2026-09-05', qrCodeId: 'QR-ROOM-108' },

  // FLOOR 2 (Key Demo Floor - Includes Room 205)
  { id: 'room-201', roomNumber: '201', floor: 2, roomType: 'DELUXE', status: 'OCCUPIED', currentGuestName: 'David Miller', currentGuestPhone: '+91 98201 22201', checkInDate: '2026-08-29', checkOutDate: '2026-09-02', qrCodeId: 'QR-ROOM-201' },
  { id: 'room-202', roomNumber: '202', floor: 2, roomType: 'DELUXE', status: 'AVAILABLE', qrCodeId: 'QR-ROOM-202' },
  { id: 'room-203', roomNumber: '203', floor: 2, roomType: 'PREMIUM_KING', status: 'OCCUPIED', currentGuestName: 'Sneha Patel', currentGuestPhone: '+91 98201 22203', checkInDate: '2026-08-28', checkOutDate: '2026-08-31', qrCodeId: 'QR-ROOM-203' },
  { id: 'room-204', roomNumber: '204', floor: 2, roomType: 'PREMIUM_KING', status: 'OCCUPIED', currentGuestName: 'Arjun Kapoor', currentGuestPhone: '+91 98201 22204', checkInDate: '2026-08-30', checkOutDate: '2026-09-04', qrCodeId: 'QR-ROOM-204' },
  { id: 'room-205', roomNumber: '205', floor: 2, roomType: 'EXECUTIVE', status: 'OCCUPIED', currentGuestName: 'Aditya Sharma', currentGuestPhone: '+91 98201 22205', checkInDate: '2026-08-30', checkOutDate: '2026-09-03', qrCodeId: 'QR-ROOM-205' },
  { id: 'room-206', roomNumber: '206', floor: 2, roomType: 'DELUXE', status: 'AVAILABLE', qrCodeId: 'QR-ROOM-206' },
  { id: 'room-207', roomNumber: '207', floor: 2, roomType: 'DELUXE', status: 'OCCUPIED', currentGuestName: 'Tanvi Shah', currentGuestPhone: '+91 98201 22207', checkInDate: '2026-08-29', checkOutDate: '2026-09-01', qrCodeId: 'QR-ROOM-207' },
  { id: 'room-208', roomNumber: '208', floor: 2, roomType: 'SUITE', status: 'OCCUPIED', currentGuestName: 'Raghav Singhal', currentGuestPhone: '+91 98201 22208', checkInDate: '2026-08-26', checkOutDate: '2026-08-31', qrCodeId: 'QR-ROOM-208' },

  // FLOOR 3
  { id: 'room-301', roomNumber: '301', floor: 3, roomType: 'EXECUTIVE', status: 'OCCUPIED', currentGuestName: 'Meera Nambiar', currentGuestPhone: '+91 98201 33301', checkInDate: '2026-08-30', checkOutDate: '2026-09-03', qrCodeId: 'QR-ROOM-301' },
  { id: 'room-302', roomNumber: '302', floor: 3, roomType: 'EXECUTIVE', status: 'OCCUPIED', currentGuestName: 'Rohan Joshi', currentGuestPhone: '+91 98201 33302', checkInDate: '2026-08-29', checkOutDate: '2026-09-02', qrCodeId: 'QR-ROOM-302' },
  { id: 'room-303', roomNumber: '303', floor: 3, roomType: 'PREMIUM_KING', status: 'AVAILABLE', qrCodeId: 'QR-ROOM-303' },
  { id: 'room-304', roomNumber: '304', floor: 3, roomType: 'PREMIUM_KING', status: 'OCCUPIED', currentGuestName: 'Farhan Akhtar', currentGuestPhone: '+91 98201 33304', checkInDate: '2026-08-28', checkOutDate: '2026-09-01', qrCodeId: 'QR-ROOM-304' },
  { id: 'room-305', roomNumber: '305', floor: 3, roomType: 'DELUXE', status: 'OCCUPIED', currentGuestName: 'Neha Sen', currentGuestPhone: '+91 98201 33305', checkInDate: '2026-08-30', checkOutDate: '2026-09-04', qrCodeId: 'QR-ROOM-305' },
  { id: 'room-306', roomNumber: '306', floor: 3, roomType: 'DELUXE', status: 'CLEANING', qrCodeId: 'QR-ROOM-306' },
  { id: 'room-307', roomNumber: '307', floor: 3, roomType: 'SUITE', status: 'OCCUPIED', currentGuestName: 'Gaurav Aggarwal', currentGuestPhone: '+91 98201 33307', checkInDate: '2026-08-25', checkOutDate: '2026-08-31', qrCodeId: 'QR-ROOM-307' },
  { id: 'room-308', roomNumber: '308', floor: 3, roomType: 'SUITE', status: 'AVAILABLE', qrCodeId: 'QR-ROOM-308' },

  // FLOOR 4
  { id: 'room-401', roomNumber: '401', floor: 4, roomType: 'PRESIDENTIAL', status: 'OCCUPIED', currentGuestName: 'Lord Alistair Sterling', currentGuestPhone: '+44 7700 900077', checkInDate: '2026-08-27', checkOutDate: '2026-09-05', qrCodeId: 'QR-ROOM-401' },
  { id: 'room-402', roomNumber: '402', floor: 4, roomType: 'PRESIDENTIAL', status: 'AVAILABLE', qrCodeId: 'QR-ROOM-402' },
  { id: 'room-403', roomNumber: '403', floor: 4, roomType: 'SUITE', status: 'OCCUPIED', currentGuestName: 'Dr. Siddharth Rao', currentGuestPhone: '+91 98201 44403', checkInDate: '2026-08-29', checkOutDate: '2026-09-02', qrCodeId: 'QR-ROOM-403' },
  { id: 'room-404', roomNumber: '404', floor: 4, roomType: 'SUITE', status: 'OCCUPIED', currentGuestName: 'Kavita Menon', currentGuestPhone: '+91 98201 44404', checkInDate: '2026-08-30', checkOutDate: '2026-09-03', qrCodeId: 'QR-ROOM-404' },
  { id: 'room-405', roomNumber: '405', floor: 4, roomType: 'EXECUTIVE', status: 'AVAILABLE', qrCodeId: 'QR-ROOM-405' },
  { id: 'room-406', roomNumber: '406', floor: 4, roomType: 'EXECUTIVE', status: 'OCCUPIED', currentGuestName: 'Harish Verma', currentGuestPhone: '+91 98201 44406', checkInDate: '2026-08-28', checkOutDate: '2026-08-31', qrCodeId: 'QR-ROOM-406' },
  { id: 'room-407', roomNumber: '407', floor: 4, roomType: 'DELUXE', status: 'OCCUPIED', currentGuestName: 'Priya Kulkarni', currentGuestPhone: '+91 98201 44407', checkInDate: '2026-08-30', checkOutDate: '2026-09-04', qrCodeId: 'QR-ROOM-407' },
  { id: 'room-408', roomNumber: '408', floor: 4, roomType: 'DELUXE', status: 'CLEANING', qrCodeId: 'QR-ROOM-408' }
];
