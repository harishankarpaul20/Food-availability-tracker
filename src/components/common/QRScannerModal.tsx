import React, { useState } from 'react';
import { useRoom } from '../../context/RoomContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { QrCode, X, CheckCircle2, Sparkles, Building } from 'lucide-react';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ isOpen, onClose }) => {
  const { rooms } = useRoom();
  const { setRoomNumber, currentRoomNumber } = useAuth();
  const [selectedRoom, setSelectedRoom] = useState<string>(currentRoomNumber || '205');
  const [isScanning, setIsScanning] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSimulateScan = (roomNum: string) => {
    setIsScanning(true);
    setTimeout(() => {
      setRoomNumber(roomNum);
      setIsScanning(false);
      onClose();
      navigate('/guest/menu');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                In-Room QR Code Scanner
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Instantly connect to your room dining terminal
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Scanner Viewfinder Simulation */}
        <div className="my-6 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900 text-white relative overflow-hidden">
          {/* Animated scanning laser line */}
          <div className="w-48 h-48 border-2 border-dashed border-brand-400/80 rounded-2xl flex flex-col items-center justify-center p-4 relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-400 to-transparent animate-bounce" />
            <QrCode className="w-24 h-24 text-slate-600 animate-pulse" />
            <p className="text-[11px] text-brand-300 font-semibold mt-2">
              {isScanning ? 'Syncing Room Terminal...' : 'Aim Camera at Table QR'}
            </p>
          </div>
        </div>

        {/* Room Picker Selector */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
            Or select your hotel room directly:
          </label>
          <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto custom-scrollbar p-1">
            {rooms.map((room) => {
              const isSelected = selectedRoom === room.roomNumber;
              return (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoom(room.roomNumber)}
                  className={`p-2.5 rounded-xl text-center border transition-all ${
                    isSelected
                      ? 'border-brand-600 bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-bold shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs'
                  }`}
                >
                  <span className="text-xs font-bold block">Room {room.roomNumber}</span>
                  <span className="text-[10px] text-slate-400 block font-normal">Fl {room.floor}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSimulateScan(selectedRoom)}
            disabled={isScanning}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-lg shadow-brand-600/20 transition-all hover:scale-105"
          >
            {isScanning ? (
              <span>Connecting...</span>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Room {selectedRoom} & View Menu</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
