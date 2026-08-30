import React from 'react';
import { Order } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { Monogram } from '../brand/Monogram';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { triggerPrintOrderReceipt } from '../../utils/printReceipt';
import { Printer } from 'lucide-react';

interface PrintableReceiptProps {
  order: Order;
  showButton?: boolean;
}

export const PrintableReceipt: React.FC<PrintableReceiptProps> = ({ order, showButton = true }) => {
  const { settings } = useSettings();

  const handlePrint = () => {
    triggerPrintOrderReceipt(order, settings);
  };

  return (
    <div className="space-y-4">
      {showButton && (
        <div className="flex justify-end no-print">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold shadow-md hover:bg-slate-800 transition-all hover:scale-105"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt</span>
          </button>
        </div>
      )}

      {/* Visual Receipt Preview Card */}
      <div
        id="printable-receipt-area"
        className="w-full max-w-sm mx-auto p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-xl font-mono text-xs space-y-4"
      >
        {/* Monogram & Hotel Header */}
        <div className="text-center space-y-1">
          <div className="flex justify-center mb-2">
            <Monogram size="sm" variant="receipt" />
          </div>
          <h3 className="font-serif font-black text-sm uppercase tracking-wider text-black">
            {settings.hotelName}
          </h3>
          <p className="text-[10px] text-slate-500 font-sans uppercase">Room Service Dining</p>
          <p className="text-[10px] text-slate-500 font-sans">{settings.address}</p>
          <p className="text-[10px] text-slate-500 font-sans">Tel: {settings.phone}</p>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-slate-400 my-2" />

        {/* Order Meta */}
        <div className="space-y-1 text-[11px]">
          <div className="flex justify-between">
            <span className="text-slate-500">Order ID:</span>
            <span className="font-bold">{order.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Room Number:</span>
            <span className="font-bold">Room {order.roomNumber} (Fl {order.floor})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Guest Name:</span>
            <span>{order.guestName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Date & Time:</span>
            <span>{formatDateTime(order.createdAt)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Status:</span>
            <span className="font-bold uppercase text-emerald-700">{order.orderStatus}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-slate-900 my-2" />

        {/* Itemised list */}
        <div className="space-y-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-xs">
              <div className="pr-2">
                <span className="font-bold">{item.foodName}</span> × {item.quantity}
                {item.specialInstructions && (
                  <span className="block text-[10px] text-slate-500 italic">
                    Note: {item.specialInstructions}
                  </span>
                )}
              </div>
              <span className="font-semibold whitespace-nowrap">
                {formatCurrency(item.price * item.quantity, settings.currencySymbol)}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-slate-400 my-2" />

        {/* Totals Calculation */}
        <div className="space-y-1 text-xs">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal:</span>
            <span>{formatCurrency(order.subtotal, settings.currencySymbol)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Service Charge ({settings.serviceChargePercentage}%):</span>
            <span>{formatCurrency(order.serviceCharge, settings.currencySymbol)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Tax ({settings.taxPercentage}%):</span>
            <span>{formatCurrency(order.tax, settings.currencySymbol)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-700 font-semibold">
              <span>Discount ({order.couponCode || 'Promo'}):</span>
              <span>-{formatCurrency(order.discount, settings.currencySymbol)}</span>
            </div>
          )}

          <div className="border-t border-slate-900 pt-2 flex justify-between text-sm font-black">
            <span>GRAND TOTAL:</span>
            <span>{formatCurrency(order.total, settings.currencySymbol)}</span>
          </div>
        </div>

        {/* Footer info & Barcode representation */}
        <div className="text-center pt-2 space-y-1">
          <p className="text-[10px] text-slate-500">Thank you for dining with us.</p>
          <p className="text-[9px] text-slate-400">Questions? Dial Ext. 104 from your room phone</p>
          <div className="font-mono text-sm tracking-[6px] font-bold pt-1 select-none">
            |||| | ||||| || |||| ||
          </div>
        </div>
      </div>
    </div>
  );
};
