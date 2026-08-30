import React from 'react';
import { useFood } from '../../context/FoodContext';
import { useOrder } from '../../context/OrderContext';
import { useRoom } from '../../context/RoomContext';
import { wastageService } from '../../services/wastageService';
import { exportToCSV, exportToJSON } from '../../utils/exportData';
import { useNotification } from '../../context/NotificationContext';
import { Download, FileSpreadsheet, FileCode, CheckCircle2 } from 'lucide-react';

export const AdminReportsPage: React.FC = () => {
  const { foods } = useFood();
  const { orders } = useOrder();
  const { rooms } = useRoom();
  const { showToast } = useNotification();

  const handleExportOrdersCSV = () => {
    const data = orders.map((o) => ({
      'Order ID': o.id,
      'Date': o.createdAt,
      'Room': o.roomNumber,
      'Floor': o.floor,
      'Guest': o.guestName,
      'Items': o.items.map((i) => `${i.foodName} (${i.quantity})`).join('; '),
      'Subtotal': o.subtotal,
      'Service Charge': o.serviceCharge,
      'Tax': o.tax,
      'Discount': o.discount,
      'Total': o.total,
      'Status': o.orderStatus,
      'Payment': o.paymentMethod,
    }));
    exportToCSV(`shfa-orders-report-${new Date().toISOString().split('T')[0]}`, data);
    showToast('Report Exported', 'Orders CSV downloaded successfully.', 'SUCCESS');
  };

  const handleExportFoodsCSV = () => {
    const data = foods.map((f) => ({
      'Dish Name': f.name,
      'Category': f.categoryId,
      'Price': f.price,
      'Portions In Stock': f.quantity,
      'Total Sold': f.soldQuantity,
      'Prep Time (mins)': f.preparationTimeMinutes,
      'Rating': f.rating,
      'Dietary': f.dietary,
    }));
    exportToCSV(`shfa-food-inventory-${new Date().toISOString().split('T')[0]}`, data);
    showToast('Report Exported', 'Food catalog CSV downloaded.', 'SUCCESS');
  };

  const handleExportWastageCSV = () => {
    const data = wastageService.getWastageRecords().map((w) => ({
      'Date': w.date,
      'Food': w.foodName,
      'Category': w.categoryName,
      'Quantity': w.quantity,
      'Cost Loss': w.totalCost,
      'Reason': w.reason,
      'Reported By': w.reportedBy,
    }));
    exportToCSV(`shfa-wastage-report-${new Date().toISOString().split('T')[0]}`, data);
    showToast('Report Exported', 'Food wastage report downloaded.', 'SUCCESS');
  };

  const handleExportFullJSON = () => {
    const fullData = {
      hotelOrders: orders,
      foodInventory: foods,
      hotelRooms: rooms,
      wastageLedger: wastageService.getWastageRecords(),
      exportedAt: new Date().toISOString(),
    };
    exportToJSON(`shfa-full-database-backup-${new Date().toISOString().split('T')[0]}`, fullData);
    showToast('Backup Created', 'Full system JSON backup downloaded.', 'SUCCESS');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      <div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
          Export Reports & Data Backups
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Generate financial CSV spreadsheets for accounting or backup the entire database in JSON.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Card 1: Orders CSV */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border border-emerald-200 dark:border-emerald-800 w-max">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
              Room Orders Ledger (CSV)
            </h3>
            <p className="text-xs text-slate-500">
              Export all {orders.length} transaction records, room numbers, item breakdowns, taxes, and payment methods.
            </p>
          </div>

          <button
            onClick={handleExportOrdersCSV}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download Orders CSV</span>
          </button>
        </div>

        {/* Card 2: Food Inventory CSV */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-600 border border-brand-200 dark:border-brand-800 w-max">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
              Food Menu & Stock (CSV)
            </h3>
            <p className="text-xs text-slate-500">
              Export current remaining portions, prices, total sales quantities, and ratings for all dishes.
            </p>
          </div>

          <button
            onClick={handleExportFoodsCSV}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download Inventory CSV</span>
          </button>
        </div>

        {/* Card 3: Wastage CSV */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950 text-rose-600 border border-rose-200 dark:border-rose-800 w-max">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
              Food Waste Audit Report (CSV)
            </h3>
            <p className="text-xs text-slate-500">
              Export recorded wasted portions, financial loss figures, and classification reasons.
            </p>
          </div>

          <button
            onClick={handleExportWastageCSV}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download Wastage CSV</span>
          </button>
        </div>

        {/* Card 4: Full JSON Backup */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950 text-purple-600 border border-purple-200 dark:border-purple-800 w-max">
              <FileCode className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
              Complete System Database (JSON)
            </h3>
            <p className="text-xs text-slate-500">
              Full data dump including orders, foods, categories, rooms, users, coupons, and wastage records.
            </p>
          </div>

          <button
            onClick={handleExportFullJSON}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download System JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
};
