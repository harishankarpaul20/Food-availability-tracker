import React, { createContext, useContext, useState, useCallback } from 'react';
import { HotelRoom, RoomStatus } from '../types';
import { roomService } from '../services/roomService';
import { storageService } from '../services/storageService';

interface RoomContextType {
  rooms: HotelRoom[];
  refreshRooms: () => void;
  getRoomByNumber: (roomNumber: string) => HotelRoom | undefined;
  addRoom: (room: Omit<HotelRoom, 'id' | 'qrCodeId'>) => HotelRoom;
  updateRoom: (id: string, updates: Partial<HotelRoom>) => HotelRoom | null;
  updateRoomStatus: (roomNumber: string, status: RoomStatus, guestName?: string) => HotelRoom | null;
  deleteRoom: (id: string) => boolean;
  activeOccupiedRooms: HotelRoom[];
  floors: number[];
}

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<HotelRoom[]>(() => {
    storageService.initStorage();
    return roomService.getAllRooms();
  });

  const refreshRooms = useCallback(() => {
    setRooms([...roomService.getAllRooms()]);
  }, []);

  const getRoomByNumber = (roomNumber: string) => {
    return roomService.getRoomByNumber(roomNumber);
  };

  const addRoom = (roomData: Omit<HotelRoom, 'id' | 'qrCodeId'>) => {
    const created = roomService.addRoom(roomData);
    refreshRooms();
    return created;
  };

  const updateRoom = (id: string, updates: Partial<HotelRoom>) => {
    const updated = roomService.updateRoom(id, updates);
    refreshRooms();
    return updated;
  };

  const updateRoomStatus = (roomNumber: string, status: RoomStatus, guestName?: string) => {
    const updated = roomService.updateRoomStatus(roomNumber, status, guestName);
    refreshRooms();
    return updated;
  };

  const deleteRoom = (id: string) => {
    const res = roomService.deleteRoom(id);
    refreshRooms();
    return res;
  };

  const activeOccupiedRooms = rooms.filter((r) => r.status === 'OCCUPIED');

  const floors = Array.from(new Set(rooms.map((r) => r.floor))).sort((a, b) => a - b);

  return (
    <RoomContext.Provider
      value={{
        rooms,
        refreshRooms,
        getRoomByNumber,
        addRoom,
        updateRoom,
        updateRoomStatus,
        deleteRoom,
        activeOccupiedRooms,
        floors,
      }}
    >
      {children}
    </RoomContext.Provider>
  );
};

export const useRoom = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error('useRoom must be used within a RoomProvider');
  }
  return context;
};
