import React, { useState } from 'react';
import { useRoom } from '../../context/RoomContext';
import { HotelRoom, RoomStatus, RoomType } from '../../types';
import { RoomFormModal } from '../../components/admin/RoomFormModal';
import { ConfirmationModal } from '../../components/common/ConfirmationModal';
import { useNotification } from '../../context/NotificationContext';
import {
  Plus,
  Search,
  DoorOpen,
  QrCode,
  Edit2,
  Trash2,
  CheckCircle2,
  UserCheck,
  Wrench,
  Sparkles,
} from 'lucide-react';

export const AdminRoomsPage: React.FC = () => {
  const { rooms, floors, deleteRoom } = useRoom();
  const { showToast } = useNotification();

  const [selectedFloor, setSelectedFloor] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [roomToEdit, setRoomToEdit] = useState<HotelRoom | null>(null);
  const [roomToDelete, setRoomToDelete] = useState<HotelRoom | null>(null);
  const [qrModalRoom, setQrModalRoom] = useState<HotelRoom | null>(null);

  const filteredRooms = rooms.filter((r) => {
    if (selectedFloor !== 'ALL' && r.floor !== Number(selectedFloor)) return false;
    if (selectedStatus !== 'ALL' && r.status !== selectedStatus) return false;
    return true;
  });

  const getStatusBadge = (status: RoomStatus) => {
    switch (status) {
      case 'OCCUPIED':
        return (
          <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800">
            Occupied (Guest In)
          </span>
        );
      case 'AVAILABLE':
        return (
          <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-[10px] border border-blue-200 dark:border-blue-800">
            Vacant / Available
          </span>
        );
      case 'CLEANING':
        return (
          <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold text-[10px] border border-amber-200 dark:border-amber-800">
            Housekeeping
          </span>
        );
      case 'MAINTENANCE':
        return (
          <span className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold text-[10px] border border-rose-200 dark:border-rose-800">
            Maintenance
          </span>
        );
    }
  };

  const handleConfirmDelete = () => {
    if (roomToDelete) {
      deleteRoom(roomToDelete.id);
      showToast('Room Deleted', `Room ${roomToDelete.roomNumber} removed.`, 'SUCCESS');
      setRoomToDelete(null);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Hotel Rooms & In-Room QR Codes
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage {rooms.length} guest rooms across {floors.length} floors and generate in-room table QR codes.
          </p>
        </div>

        <button
          onClick={() => {
            setRoomToEdit(null);
            setIsFormOpen(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Room</span>
        </button>
      </div>

      {/* FILTER ROW */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col sm:flex-row items-center gap-3">
        <select
          value={selectedFloor}
          onChange={(e) => setSelectedFloor(e.target.value)}
          className="w-full sm:w-48 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
        >
          <option value="ALL">All Floors (1 - 4)</option>
          {floors.map((f) => (
            <option key={f} value={f}>
              Floor {f}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="w-full sm:w-48 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
        >
          <option value="ALL">All Occupancy States</option>
          <option value="OCCUPIED">Occupied (Guest In)</option>
          <option value="AVAILABLE">Available / Vacant</option>
          <option value="CLEANING">Housekeeping</option>
          <option value="MAINTENANCE">Maintenance</option>
        </select>
      </div>

      {/* ROOMS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-300 font-black text-xs flex items-center justify-center border border-brand-200 dark:border-brand-800">
                    {room.roomNumber}
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Floor {room.floor}
                  </span>
                </div>

                {getStatusBadge(room.status)}
              </div>

              <p className="text-[11px] font-semibold text-slate-500">
                Type: <strong>{room.roomType.replace(/_/g, ' ')}</strong>
              </p>

              {room.currentGuestName ? (
                <p className="text-xs text-slate-800 dark:text-slate-200 font-bold mt-1 truncate">
                  Guest: {room.currentGuestName}
                </p>
              ) : (
                <p className="text-[11px] text-slate-400 italic mt-1">No guest currently registered</p>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <button
                onClick={() => setQrModalRoom(room)}
                className="flex items-center gap-1 font-bold text-brand-600 dark:text-brand-400 hover:underline"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>QR Code</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    setRoomToEdit(room);
                    setIsFormOpen(true);
                  }}
                  className="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg"
                  title="Edit Room"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setRoomToDelete(room)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                  title="Delete Room"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* QR MODAL */}
      {qrModalRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/70" onClick={() => setQrModalRoom(null)} />
          <div className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl text-center space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Room {qrModalRoom.roomNumber} Dining QR
            </h3>
            <p className="text-xs text-slate-500">
              Print and place on the bedside table in Room {qrModalRoom.roomNumber} (Floor {qrModalRoom.floor}).
            </p>

            <div className="p-6 rounded-2xl bg-slate-950 text-white flex flex-col items-center justify-center">
              <QrCode className="w-36 h-36 text-white" />
              <span className="font-mono text-xs font-bold text-amber-400 mt-2">
                SHFA://ROOM/{qrModalRoom.roomNumber}
              </span>
            </div>

            <button
              onClick={() => {
                showToast('Printing QR Tag', `Sent Room ${qrModalRoom.roomNumber} QR to printer.`, 'INFO');
                setQrModalRoom(null);
              }}
              className="w-full py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs"
            >
              Print Table QR Tag
            </button>
          </div>
        </div>
      )}

      <RoomFormModal
        roomToEdit={roomToEdit}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setRoomToEdit(null);
        }}
      />

      <ConfirmationModal
        isOpen={!!roomToDelete}
        title="Delete Hotel Room"
        message={`Are you sure you want to remove Room ${roomToDelete?.roomNumber}?`}
        confirmLabel="Delete Room"
        isDestructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setRoomToDelete(null)}
      />
    </div>
  );
};
