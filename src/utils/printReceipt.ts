import { Order, HotelSettings } from '../types';
import { formatCurrency, formatDateTime } from './formatters';

export function triggerPrintOrderReceipt(order: Order, settings: HotelSettings) {
  const printWindow = window.open('', '_blank', 'width=450,height=700');
  if (!printWindow) {
    window.print();
    return;
  }

  const itemsHtml = order.items
    .map(
      (item) => `
      <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px;">
        <div style="flex: 1; padding-right: 8px;">
          <strong>${item.foodName}</strong> × ${item.quantity}
          ${item.specialInstructions ? `<div style="font-size: 11px; color: #555; font-style: italic;">Note: ${item.specialInstructions}</div>` : ''}
        </div>
        <div style="font-weight: 600; white-space: nowrap;">${formatCurrency(item.price * item.quantity, settings.currencySymbol)}</div>
      </div>
    `
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Receipt - ${order.id}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body {
            font-family: 'Courier New', Courier, monospace, system-ui;
            width: 76mm;
            margin: 0 auto;
            padding: 15px 10px;
            color: #111;
            font-size: 12px;
            line-height: 1.4;
          }
          .text-center { text-align: center; }
          .monogram-box {
            display: inline-block;
            border: 2px solid #000;
            padding: 4px 10px;
            font-weight: 900;
            font-size: 16px;
            letter-spacing: 2px;
            margin-bottom: 8px;
          }
          .divider {
            border-top: 1px dashed #444;
            margin: 10px 0;
          }
          .double-divider {
            border-top: 2px solid #000;
            border-bottom: 1px solid #000;
            height: 3px;
            margin: 10px 0;
          }
          .row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 4px;
          }
          .total-row {
            font-size: 15px;
            font-weight: bold;
            margin: 8px 0;
          }
          .barcode {
            text-align: center;
            letter-spacing: 5px;
            font-size: 14px;
            font-weight: bold;
            margin-top: 12px;
          }
        </style>
      </head>
      <body>
        <div class="text-center">
          <div class="monogram-box">SHFA</div>
          <div style="font-weight: bold; font-size: 14px; text-transform: uppercase;">${settings.hotelName}</div>
          <div style="font-size: 10px;">ROOM DINING & GUEST SERVICE</div>
          <div style="font-size: 10px; color: #555;">${settings.address}</div>
          <div style="font-size: 10px;">Tel: ${settings.phone}</div>
        </div>

        <div class="divider"></div>

        <div class="row">
          <span>Order ID:</span>
          <strong>${order.id}</strong>
        </div>
        <div class="row">
          <span>Room Number:</span>
          <strong>Room ${order.roomNumber} (Floor ${order.floor})</strong>
        </div>
        <div class="row">
          <span>Guest Name:</span>
          <span>${order.guestName}</span>
        </div>
        <div class="row">
          <span>Date & Time:</span>
          <span>${formatDateTime(order.createdAt)}</span>
        </div>
        <div class="row">
          <span>Payment:</span>
          <span>${order.paymentMethod.replace(/_/g, ' ')} (${order.paymentStatus})</span>
        </div>

        <div class="double-divider"></div>

        <div>
          ${itemsHtml}
        </div>

        <div class="divider"></div>

        <div class="row">
          <span>Subtotal:</span>
          <span>${formatCurrency(order.subtotal, settings.currencySymbol)}</span>
        </div>
        <div class="row">
          <span>Service Charge (${settings.serviceChargePercentage}%):</span>
          <span>${formatCurrency(order.serviceCharge, settings.currencySymbol)}</span>
        </div>
        <div class="row">
          <span>GST / Tax (${settings.taxPercentage}%):</span>
          <span>${formatCurrency(order.tax, settings.currencySymbol)}</span>
        </div>
        ${
          order.discount > 0
            ? `<div class="row" style="color: #2e7d32;">
                <span>Discount (${order.couponCode || 'Promo'}):</span>
                <span>-${formatCurrency(order.discount, settings.currencySymbol)}</span>
              </div>`
            : ''
        }

        <div class="divider"></div>

        <div class="row total-row">
          <span>GRAND TOTAL:</span>
          <span>${formatCurrency(order.total, settings.currencySymbol)}</span>
        </div>

        <div class="double-divider"></div>

        ${
          order.specialInstructions
            ? `<div style="font-size: 11px; margin-bottom: 8px;">
                <strong>Special Request:</strong> ${order.specialInstructions}
              </div>`
            : ''
        }

        <div class="text-center" style="margin-top: 15px;">
          <div>*** THANK YOU FOR ORDERING ***</div>
          <div style="font-size: 10px; margin-top: 4px;">For prompt assistance, dial extension 104 from your room.</div>
          <div class="barcode">||| | |||| || ||| |||||</div>
        </div>

        <script>
          window.onload = function() {
            window.print();
            setTimeout(function() { window.close(); }, 700);
          }
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
}
