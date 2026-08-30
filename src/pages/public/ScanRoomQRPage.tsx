import React, { useState } from 'react';
import { useRoom } from '../../context/RoomContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../../context/NotificationContext';
import { Monogram } from '../../components/brand/Monogram';
import { QrCode, DoorOpen, CheckCircle2, Sparkles, Building, ArrowRight } from 'lucide-react';

export const ScanRoomQRPage: React.FC = () => {
  const { rooms, floors } = useRoom();
  const { setRoomNumber, currentRoomNumber } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [selectedFloor, setSelectedFloor] = useState<number>(2);
  const [activeRoom, setActiveRoom] = useState<string>(currentRoomNumber || '205');
  const [isSyncing, setIsSyncing] = useState(false);

  const floorRooms = rooms.filter((r) => r.floor === selectedFloor);

  const handleSelectRoom = (roomNum: string) => {
    setActiveRoom(roomNum);
    setIsSyncing(true);

    setTimeout(() => {
      setRoomNumber(roomNum);
      setIsSyncing(false);
      showToast('Room Connected', `Successfully connected to Room ${roomNum} dining terminal!`, 'SUCCESS');
      navigate('/guest/menu');
    }, 700);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* HEADER */}
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-2">
          <Monogram size="md" variant="brand" />
        </div>
        <h1 className="font-serif font-black text-3xl sm:text-4xl text-slate-900 dark:text-white">
          In-Room QR Code Terminal
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
          Scan or pick your room number to automatically personalize food availability, special offers, and room service delivery.
        </p>
      </div>

      {/* SCANNER SIMULATOR CARD */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Camera Simulation Box */}
          <div className="p-6 rounded-2xl bg-slate-950 text-white flex flex-col items-center justify-center relative overflow-hidden border border-slate-800">
            <div className="w-48 h-48 border-2 border-dashed border-brand-400 rounded-2xl flex flex-col items-center justify-center p-4 relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-400 to-transparent animate-bounce" />
              <QrCode className="w-24 h-24 text-slate-700 animate-pulse" />
              <span className="text-[11px] font-bold text-amber-300 mt-2">
                {isSyncing ? `Syncing Room ${activeRoom}...` : 'Virtual QR Camera Active'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-4 text-center">
              Scanning automatically locks your room coordinates & guest account.
            </p>
          </div>

          {/* Right: Quick Floor & Room Selector */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Select Floor Level
              </label>
              <div className="flex items-center gap-2">
                {floors.map((f) => (
                  <button
                    key={f}
                    onClick={() => setSelectedFloor(f)}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                      selectedFloor === f
                        ? 'bg-brand-600 text-white border-brand-600 shadow-md'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Floor {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Floor {selectedFloor} Rooms:
              </label>
              <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto custom-scrollbar p-1">
                {floorRooms.map((r) => {
                  const isCurrent = activeRoom === r.roomNumber;
                  return (
                    <button
                      key={r.id}
                      onClick={() => handleSelectRoom(r.roomNumber)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        isCurrent
                          ? 'border-brand-600 bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-extrabold shadow-sm scale-105'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs'
                      }`}
                    >
                      <span className="block font-bold">Room {r.roomNumber}</span>
                      <span className="block text-[9px] text-slate-400">{r.roomType.replace('_', ' ')}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Connected Room: <strong>Room {activeRoom}</strong>
              </span>
              <button
                onClick={() => handleSelectRoom(activeRoom)}
                className="flex items-center gap-1 font-bold text-brand-600 dark:text-brand-400 hover:underline"
              >
                <span>View Menu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
