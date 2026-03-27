const SHIPROCKET_API = 'https://apiv2.shiprocket.in/v1/external';

export async function loginShiprocket() {
  const response = await fetch(`${SHIPROCKET_API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.SHIPROCKET_EMAIL,
      password: process.env.SHIPROCKET_PASSWORD,
    }),
  });
  
  const data = await response.json();
  return data.token;
}

export async function createShipmentShiprocket(order: any, token: string) {
  const response = await fetch(`${SHIPROCKET_API}/orders/create/adhoc`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      order_id: order.id,
      order_date: new Date().toISOString(),
      pickup_location: 'Primary',
      billing_customer_name: order.customerName,
      billing_address: order.address.line1,
      billing_city: order.address.city,
      billing_pincode: order.address.pincode,
      billing_state: order.address.state,
      billing_country: 'India',
      billing_email: order.customerEmail,
      billing_phone: order.customerPhone,
      shipping_is_billing: true,
      order_items: order.items.map((item: any) => ({
        name: item.name,
        sku: item.sku || 'DEFAULT',
        units: item.quantity,
        selling_price: item.price,
      })),
      payment_method: order.paymentMethod === 'COD' ? 'COD' : 'Prepaid',
      sub_total: order.total,
      length: 30,
      breadth: 20,
      height: 10,
      weight: 0.5,
    }),
  });

  return await response.json();
}