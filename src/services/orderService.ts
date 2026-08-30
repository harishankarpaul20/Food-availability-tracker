import { Order, OrderStatus, CartItem, User, HotelSettings } from '../types';
import { storageService } from './storageService';
import { foodService } from './foodService';
import { generateOrderId, generateNotificationId } from '../utils/orderIdGenerator';
import { sounds } from '../utils/soundEffects';

class OrderService {
  getAllOrders(): Order[] {
    const orders = storageService.getItem<Order[]>(storageService.KEYS.ORDERS, []);
    return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getOrderById(id: string): Order | undefined {
    return this.getAllOrders().find((o) => o.id === id);
  }

  getOrdersByGuestId(guestId: string): Order[] {
    return this.getAllOrders().filter((o) => o.guestId === guestId);
  }

  getOrdersByRoomNumber(roomNumber: string): Order[] {
    return this.getAllOrders().filter((o) => o.roomNumber === roomNumber);
  }

  saveOrders(orders: Order[]): void {
    storageService.setItem(storageService.KEYS.ORDERS, orders);
  }

  /**
   * Submit new order (Section 31 & 94 of Master Specification)
   * 1. Generates unique order ID (ORD-2026-XXXXX)
   * 2. Automatically decrements inventory portions from food items
   * 3. Creates kitchen notification
   * 4. Logs initial timeline event
   * 5. Returns completed Order object
   */
  createOrder(params: {
    guest: User;
    roomNumber: string;
    floor: number;
    items: CartItem[];
    subtotal: number;
    serviceCharge: number;
    tax: number;
    discount: number;
    couponCode?: string;
    total: number;
    paymentMethod: Order['paymentMethod'];
    specialInstructions?: string;
    settings: HotelSettings;
  }): Order {
    const orderId = generateOrderId();
    const now = new Date().toISOString();

    // 1. Decrement Food Quantities in Storage
    const foods = foodService.getAllFoods();
    params.items.forEach((cartItem) => {
      const fIndex = foods.findIndex((f) => f.id === cartItem.food.id);
      if (fIndex !== -1) {
        foods[fIndex].quantity = Math.max(0, foods[fIndex].quantity - cartItem.quantity);
        foods[fIndex].soldQuantity = (foods[fIndex].soldQuantity || 0) + cartItem.quantity;
      }
    });
    foodService.saveFoods(foods);

    // 2. Build Order Record
    const newOrder: Order = {
      id: orderId,
      guestId: params.guest.id,
      guestName: params.guest.name,
      guestPhone: params.guest.phone,
      roomNumber: params.roomNumber,
      floor: params.floor,
      items: params.items.map((ci) => ({
        foodId: ci.food.id,
        foodName: ci.food.name,
        image: ci.food.image,
        price: ci.food.price,
        quantity: ci.quantity,
        specialInstructions: ci.specialInstructions,
        isVegetarian: ci.food.isVegetarian,
      })),
      subtotal: params.subtotal,
      serviceCharge: params.serviceCharge,
      tax: params.tax,
      discount: params.discount,
      couponCode: params.couponCode,
      total: params.total,
      paymentMethod: params.paymentMethod,
      paymentStatus: params.paymentMethod === 'CARD' || params.paymentMethod === 'UPI' ? 'PAID' : 'PENDING',
      orderStatus: 'SUBMITTED',
      specialInstructions: params.specialInstructions,
      estimatedDeliveryMinutes: params.settings.estimatedBaseDeliveryMinutes || 25,
      timeline: [
        {
          status: 'SUBMITTED',
          timestamp: now,
          note: `Order placed for Room ${params.roomNumber}`,
        },
      ],
      createdAt: now,
    };

    const allOrders = this.getAllOrders();
    allOrders.unshift(newOrder);
    this.saveOrders(allOrders);

    // 3. Trigger Kitchen Audio & Notification
    sounds.playSuccessChime();

    // 4. Create Notification
    const notifs = storageService.getItem<any[]>(storageService.KEYS.NOTIFICATIONS, []);
    notifs.unshift({
      id: generateNotificationId(),
      targetRole: 'KITCHEN_STAFF',
      type: 'KITCHEN_ALERT',
      title: 'New Order Received',
      message: `New Order #${orderId} from Room ${params.roomNumber} (${params.items.length} items).`,
      orderId: orderId,
      link: '/kitchen/orders',
      read: false,
      createdAt: now,
    });
    storageService.setItem(storageService.KEYS.NOTIFICATIONS, notifs);

    return newOrder;
  }

  /**
   * Updates order lifecycle status through kitchen and delivery flow
   */
  updateOrderStatus(
    orderId: string,
    newStatus: OrderStatus,
    performedBy?: string,
    note?: string
  ): Order | null {
    const orders = this.getAllOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return null;

    const now = new Date().toISOString();
    const order = orders[index];

    order.orderStatus = newStatus;
    order.timeline.push({
      status: newStatus,
      timestamp: now,
      performedBy,
      note,
    });

    if (newStatus === 'ACCEPTED') order.acceptedAt = now;
    if (newStatus === 'PREPARING') order.preparingAt = now;
    if (newStatus === 'READY') order.readyAt = now;
    if (newStatus === 'OUT_FOR_DELIVERY') {
      order.outForDeliveryAt = now;
      if (performedBy) order.assignedStaffName = performedBy;
    }
    if (newStatus === 'DELIVERED') {
      order.deliveredAt = now;
      order.paymentStatus = 'PAID';
    }
    if (newStatus === 'REJECTED' || newStatus === 'CANCELLED') {
      order.cancelledAt = now;
      if (note) order.rejectionReason = note;
    }

    orders[index] = order;
    this.saveOrders(orders);

    // Create Notification for Guest
    const notifs = storageService.getItem<any[]>(storageService.KEYS.NOTIFICATIONS, []);
    let title = 'Order Update';
    let msg = `Your Order #${orderId} is now ${newStatus.toLowerCase().replace(/_/g, ' ')}.`;

    if (newStatus === 'ACCEPTED') {
      title = 'Order Accepted by Kitchen';
      msg = `The kitchen has accepted your order #${orderId} and will begin preparation shortly.`;
    } else if (newStatus === 'PREPARING') {
      title = 'Food is Cooking 👨‍🍳';
      msg = `Chef is preparing your delicious meal for Room ${order.roomNumber}.`;
    } else if (newStatus === 'READY') {
      title = 'Food is Ready!';
      msg = `Order #${orderId} is ready and waiting for room service dispatch.`;
    } else if (newStatus === 'OUT_FOR_DELIVERY') {
      title = 'Out for Delivery 🛎️';
      msg = `Room service is on the way to Room ${order.roomNumber} with your order!`;
    } else if (newStatus === 'DELIVERED') {
      title = 'Order Delivered! 🎉';
      msg = `Your order has been delivered to Room ${order.roomNumber}. Enjoy your meal!`;
    }

    notifs.unshift({
      id: generateNotificationId(),
      userId: order.guestId,
      type: 'ORDER_STATUS',
      title,
      message: msg,
      orderId,
      link: `/guest/orders/${orderId}`,
      read: false,
      createdAt: now,
    });
    storageService.setItem(storageService.KEYS.NOTIFICATIONS, notifs);

    return order;
  }
}

export const orderService = new OrderService();
