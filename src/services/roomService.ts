import { HotelRoom, RoomStatus } from '../types';
import { storageService } from './storageService';

class RoomService {
  getAllRooms(): HotelRoom[] {
    return storageService.getItem<HotelRoom[]>(storageService.KEYS.ROOMS, []);
  }

  getRoomByNumber(roomNumber: string): HotelRoom | undefined {
    return this.getAllRooms().find((r) => r.roomNumber.toLowerCase() === roomNumber.trim().toLowerCase());
  }

  saveRooms(rooms: HotelRoom[]): void {
    storageService.setItem(storageService.KEYS.ROOMS, rooms);
  }

  addRoom(room: Omit<HotelRoom, 'id' | 'qrCodeId'>): HotelRoom {
    const rooms = this.getAllRooms();
    const newRoom: HotelRoom = {
      ...room,
      id: `room-${Date.now()}`,
      qrCodeId: `QR-ROOM-${room.roomNumber}`,
    };
    rooms.push(newRoom);
    this.saveRooms(rooms);
    return newRoom;
  }

  updateRoom(id: string, updates: Partial<HotelRoom>): HotelRoom | null {
    const rooms = this.getAllRooms();
    const index = rooms.findIndex((r) => r.id === id);
    if (index === -1) return null;

    const updated: HotelRoom = {
      ...rooms[index],
      ...updates,
    };
    rooms[index] = updated;
    this.saveRooms(rooms);
    return updated;
  }

  updateRoomStatus(roomNumber: string, status: RoomStatus, guestName?: string): HotelRoom | null {
    const room = this.getRoomByNumber(roomNumber);
    if (!room) return null;
    return this.updateRoom(room.id, {
      status,
      currentGuestName: guestName !== undefined ? guestName : room.currentGuestName,
    });
  }

  deleteRoom(id: string): boolean {
    const rooms = this.getAllRooms();
    const filtered = rooms.filter((r) => r.id !== id);
    if (filtered.length === rooms.length) return false;
    this.saveRooms(filtered);
    return true;
  }
}

export const roomService = new RoomService();
