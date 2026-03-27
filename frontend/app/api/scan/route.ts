import { NextRequest, NextResponse } from 'next/server';

// Status transition rules
const STATUS_TRANSITIONS: Record<string, string> = {
  'confirmed': 'packed',      // Warehouse scans → Packed
  'packed': 'dispatched',     // Courier pickup scans → Dispatched
  'dispatched': 'out_for_delivery', // Delivery partner scans → Out for delivery
  'out_for_delivery': 'delivered',  // Final delivery scan → Delivered
};

export async function POST(request: NextRequest) {
  try {
    const { barcodeData, scannedBy, location, deviceId } = await request.json();

    // Parse barcode data
    const orderMatch = barcodeData.match(/NVPRD-(.+?)-\d+/);
    if (!orderMatch) {
      return NextResponse.json({ 
        success: false, 
        error: 'Invalid barcode format' 
      }, { status: 400 });
    }

    const orderId = orderMatch[1];

    // TODO: Get order from database
    // For now, using mock data
    const order = await getOrder(orderId);
    
    if (!order) {
      return NextResponse.json({ 
        success: false, 
        error: 'Order not found' 
      }, { status: 404 });
    }

    // Determine next status
    const nextStatus = STATUS_TRANSITIONS[order.status];
    
    if (!nextStatus) {
      return NextResponse.json({ 
        success: false, 
        error: `Cannot transition from status: ${order.status}` 
      }, { status: 400 });
    }

    // Update order status
    const updatedOrder = await updateOrderStatus(orderId, nextStatus, {
      scannedBy,
      location,
      deviceId,
      timestamp: new Date().toISOString(),
    });

    // Generate shipping label if moving to 'packed'
    let shippingLabel = null;
    if (nextStatus === 'packed') {
      shippingLabel = await generateShippingLabel(order);
    }

    // Send notification to customer
    await sendStatusUpdateNotification(order.customerId, orderId, nextStatus);

    // If dispatched, integrate with shipping partner API
    if (nextStatus === 'dispatched' && shippingLabel) {
      await createShipmentWithCourier(order, shippingLabel);
    }

    return NextResponse.json({ 
      success: true, 
      orderId,
      previousStatus: order.status,
      newStatus: nextStatus,
      shippingLabel,
      message: getStatusMessage(nextStatus),
    });

  } catch (error: any) {
    console.error('Scan processing error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}

// Mock functions - Replace with actual database/API calls
async function getOrder(orderId: string) {
  // TODO: Get from database
  return {
    id: orderId,
    status: 'confirmed',
    customerId: 'CUST123',
    customerName: 'Pradum Yadav',
    customerEmail: 'vpradum8@gmail.com',
    customerPhone: '8433676810',
    items: [
      { name: 'Royal Kurta', quantity: 1, weight: 500 }
    ],
    address: {
      line1: '123 MG Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
    },
    total: 3398,
  };
}

async function updateOrderStatus(
  orderId: string, 
  newStatus: string, 
  scanData: any
) {
  // TODO: Update in database
  console.log(`Order ${orderId} updated to ${newStatus}`, scanData);
  return { id: orderId, status: newStatus };
}

async function generateShippingLabel(order: any) {
  // Generate shipping label PDF/image
  const labelData = {
    orderId: order.id,
    from: {
      name: 'Nava Paridhan',
      address: '123 Divine Plaza, MG Road, Bangalore - 560001',
      phone: '+91 12345 67890',
    },
    to: {
      name: order.customerName,
      address: `${order.address.line1}, ${order.address.city}, ${order.address.state} - ${order.address.pincode}`,
      phone: order.customerPhone,
    },
    weight: calculateTotalWeight(order.items),
    dimensions: '30x20x10 cm',
    cod: order.paymentMethod === 'COD',
    codAmount: order.paymentMethod === 'COD' ? order.total : 0,
    barcode: `NVPRD-${order.id}-${Date.now()}`,
    date: new Date().toISOString(),
  };

  // TODO: Generate actual PDF label
  // Using libraries like 'pdfkit' or 'jspdf'
  
  return {
    url: `/api/labels/${order.id}.pdf`,
    data: labelData,
  };
}

async function createShipmentWithCourier(order: any, label: any) {
  // Integrate with shipping partner API
  // Examples: Delhivery, Shiprocket, Blue Dart, etc.
  
  // Example Delhivery API integration
  const shipmentData = {
    shipments: [{
      name: order.customerName,
      add: order.address.line1,
      pin: order.address.pincode,
      city: order.address.city,
      state: order.address.state,
      country: 'India',
      phone: order.customerPhone,
      order: order.id,
      payment_mode: order.paymentMethod === 'COD' ? 'COD' : 'Prepaid',
      return_pin: '560001',
      return_city: 'Bangalore',
      return_phone: '+91 12345 67890',
      return_add: '123 Divine Plaza',
      return_state: 'Karnataka',
      return_country: 'India',
      products_desc: 'Clothing',
      hsn_code: '61099090',
      cod_amount: order.paymentMethod === 'COD' ? order.total : 0,
      order_date: new Date().toISOString(),
      total_amount: order.total,
      seller_add: '123 Divine Plaza, Bangalore',
      seller_name: 'Nava Paridhan',
      seller_inv: order.id,
      quantity: order.items.reduce((sum: number, item: any) => sum + item.quantity, 0),
      waybill: '',
      shipment_width: '30',
      shipment_height: '10',
      weight: calculateTotalWeight(order.items),
      seller_gst_tin: '29XXXXX1234X1Z5',
      shipping_mode: 'Surface',
      address_type: 'home',
    }]
  };

  // TODO: Make actual API call to shipping partner
  console.log('Creating shipment with courier:', shipmentData);
  
  return {
    trackingId: `TRK${Date.now()}`,
    awbNumber: `AWB${Date.now()}`,
  };
}

async function sendStatusUpdateNotification(
  customerId: string, 
  orderId: string, 
  status: string
) {
  // Send email/SMS notification
  console.log(`Notification sent to customer ${customerId} for order ${orderId}: ${status}`);
  
  // TODO: Integrate with email service
  // await fetch('/api/notify', { ... });
}

function getStatusMessage(status: string): string {
  const messages: Record<string, string> = {
    'packed': '📦 Order packed and ready for pickup',
    'dispatched': '🚚 Order dispatched and in transit',
    'out_for_delivery': '🏍️ Out for delivery - Arriving today',
    'delivered': '✅ Order delivered successfully',
  };
  return messages[status] || 'Status updated';
}

function calculateTotalWeight(items: any[]): number {
  return items.reduce((sum, item) => sum + (item.weight || 500) * item.quantity, 0);
}