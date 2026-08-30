import React, { useState, useEffect } from 'react';
import { HotelRoom, RoomType, RoomStatus } from '../../types';
import { useRoom } from '../../context/RoomContext';
import { useNotification } from '../../context/NotificationContext';
import { X, DoorOpen, Check } from 'lucide-react';

interface RoomFormModalProps {
  roomToEdit?: HotelRoom | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RoomFormModal: React.FC<RoomFormModalProps> = ({ roomToEdit, isOpen, onClose }) => {
  const { addRoom, updateRoom } = useRoom();
  const { showToast } = useNotification();

  const [roomNumber, setRoomNumber] = useState('');
  const [floor, setFloor] = useState<number>(2);
  const [roomType, setRoomType] = useState<RoomType>('DELUXE');
  const [status, setStatus] = useState<RoomStatus>('AVAILABLE');
  const [currentGuestName, setCurrentGuestName] = useState('');
  const [currentGuestPhone, setCurrentGuestPhone] = useState('');

  useEffect(() => {
    if (roomToEdit) {
      setRoomNumber(roomToEdit.roomNumber);
      setFloor(roomToEdit.floor);
      setRoomType(roomToEdit.roomType);
      setStatus(roomToEdit.status);
      setCurrentGuestName(roomToEdit.currentGuestName || '');
      setCurrentGuestPhone(roomToEdit.currentGuestPhone || '');
    } else {
      setRoomNumber('');
      setFloor(2);
      setRoomType('DELUXE');
      setStatus('AVAILABLE');
      setCurrentGuestName('');
      setCurrentGuestPhone('');
    }
  }, [roomToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomNumber.trim()) return;

    if (roomToEdit) {
      updateRoom(roomToEdit.id, {
        roomNumber,
        floor,
        roomType,
        status,
        currentGuestName: currentGuestName.trim() || undefined,
        currentGuestPhone: currentGuestPhone.trim() || undefined,
      });
      showToast('Room Updated', `Room ${roomNumber} updated.`, 'SUCCESS');
    } else {
      addRoom({
        roomNumber,
        floor,
        roomType,
        status,
        currentGuestName: currentGuestName.trim() || undefined,
        currentGuestPhone: currentGuestPhone.trim() || undefined,
      });
      showToast('Room Added', `Room ${roomNumber} created.`, 'SUCCESS');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 border border-brand-200 dark:border-brand-800">
              <DoorOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {roomToEdit ? 'Edit Room' : 'Add New Room'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Room Number *</label>
              <input
                type="text"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                placeholder="e.g. 205"
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Floor Level</label>
              <input
                type="number"
                min="1"
                max="20"
                value={floor}
                onChange={(e) => setFloor(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Room Type</label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value as RoomType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
              >
                <option value="DELUXE">Deluxe Room</option>
                <option value="PREMIUM_KING">Premium King</option>
                <option value="EXECUTIVE">Executive Room</option>
                <option value="SUITE">Luxury Suite</option>
                <option value="PRESIDENTIAL">Presidential Suite</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Occupancy Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as RoomStatus)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
              >
                <option value="AVAILABLE">Available / Vacant</option>
                <option value="OCCUPIED">Occupied (Guest In)</option>
                <option value="CLEANING">Housekeeping</option>
                <option value="MAINTENANCE">Maintenance</option>
              </select>
            </div>
          </div>

          {status === 'OCCUPIED' && (
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-3">
              <span className="font-bold text-slate-700 dark:text-slate-300 block">Occupying Guest Info:</span>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Guest Full Name</label>
                <input
                  type="text"
                  value={currentGuestName}
                  onChange={(e) => setCurrentGuestName(e.target.value)}
                  placeholder="e.g. Aditya Sharma"
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Guest Phone Number</label>
                <input
                  type="text"
                  value={currentGuestPhone}
                  onChange={(e) => setCurrentGuestPhone(e.target.value)}
                  placeholder="e.g. +91 98201 22205"
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-brand-600 text-white font-bold shadow-md"
            >
              <Check className="w-4 h-4" />
              <span>{roomToEdit ? 'Save Changes' : 'Create Room'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
