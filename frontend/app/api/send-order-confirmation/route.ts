import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, orderNumber, shippingInfo, cartItems, total } = body;

    const { data, error } = await resend.emails.send({
      from: 'Nava Paridhan <onboarding@resend.dev>',
      to: [email],
      subject: `🎉 Order Confirmed - ${orderNumber}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Order Confirmation</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              background: #f5f5f5;
            }
            .email-container {
              max-width: 600px;
              margin: 40px auto;
              background: #ffffff;
              border-radius: 16px;
              overflow: hidden;
              box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            }
            .header {
              background: linear-gradient(135deg, #f59e0b 0%, #ea580c 100%);
              padding: 40px 20px;
              text-align: center;
              color: white;
            }
            .header h1 {
              font-size: 32px;
              margin-bottom: 8px;
              font-weight: 700;
            }
            .header p {
              font-size: 16px;
              opacity: 0.95;
            }
            .content {
              padding: 40px 30px;
            }
            .greeting {
              font-size: 18px;
              margin-bottom: 20px;
              color: #1f2937;
            }
            .greeting strong {
              color: #f59e0b;
            }
            .order-number-box {
              background: linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%);
              border-left: 4px solid #f59e0b;
              padding: 20px;
              margin: 30px 0;
              border-radius: 8px;
            }
            .order-number-box p {
              font-size: 14px;
              color: #78350f;
              margin-bottom: 5px;
            }
            .order-number-box h2 {
              font-size: 28px;
              color: #f59e0b;
              font-weight: 700;
            }
            .section-title {
              font-size: 20px;
              color: #1f2937;
              margin: 30px 0 15px 0;
              font-weight: 600;
              display: flex;
              align-items: center;
            }
            .section-title::before {
              content: '';
              width: 4px;
              height: 24px;
              background: #f59e0b;
              margin-right: 12px;
              border-radius: 2px;
            }
            .item {
              background: #f9fafb;
              padding: 20px;
              margin-bottom: 15px;
              border-radius: 8px;
              border: 1px solid #e5e7eb;
            }
            .item-name {
              font-size: 16px;
              font-weight: 600;
              color: #1f2937;
              margin-bottom: 8px;
            }
            .item-details {
              font-size: 14px;
              color: #6b7280;
              margin-bottom: 8px;
            }
            .item-price {
              font-size: 18px;
              font-weight: 700;
              color: #f59e0b;
            }
            .total-box {
              background: linear-gradient(135deg, #1f2937 0%, #374151 100%);
              color: white;
              padding: 25px;
              border-radius: 12px;
              margin: 30px 0;
              text-align: center;
            }
            .total-box p {
              font-size: 14px;
              opacity: 0.8;
              margin-bottom: 5px;
            }
            .total-box h3 {
              font-size: 32px;
              font-weight: 700;
            }
            .address-box {
              background: #f0fdf4;
              border: 1px solid #bbf7d0;
              padding: 20px;
              border-radius: 8px;
              margin: 20px 0;
            }
            .address-box p {
              font-size: 14px;
              color: #166534;
              line-height: 1.8;
              margin: 0;
            }
            .next-steps {
              background: #eff6ff;
              border-left: 4px solid #3b82f6;
              padding: 20px;
              border-radius: 8px;
              margin: 30px 0;
            }
            .next-steps h4 {
              color: #1e40af;
              margin-bottom: 12px;
              font-size: 16px;
            }
            .next-steps ul {
              list-style: none;
              padding: 0;
            }
            .next-steps li {
              color: #1e40af;
              padding: 6px 0;
              padding-left: 24px;
              position: relative;
              font-size: 14px;
            }
            .next-steps li::before {
              content: '✓';
              position: absolute;
              left: 0;
              color: #10b981;
              font-weight: bold;
              font-size: 16px;
            }
            .footer {
              background: #f9fafb;
              padding: 30px;
              text-align: center;
              border-top: 1px solid #e5e7eb;
            }
            .footer p {
              color: #6b7280;
              font-size: 14px;
              margin: 8px 0;
            }
            .footer a {
              color: #f59e0b;
              text-decoration: none;
              font-weight: 600;
            }
            .social-links {
              margin-top: 20px;
            }
            .social-links a {
              display: inline-block;
              margin: 0 8px;
              color: #6b7280;
              text-decoration: none;
              font-size: 12px;
            }
            @media only screen and (max-width: 600px) {
              .email-container {
                margin: 0;
                border-radius: 0;
              }
              .content {
                padding: 30px 20px;
              }
              .header h1 {
                font-size: 26px;
              }
              .order-number-box h2 {
                font-size: 24px;
              }
            }
          </style>
        </head>
        <body>
          <div class="email-container">
            <!-- Header -->
            <div class="header">
              <h1>🎉 Order Confirmed!</h1>
              <p>Thank you for shopping with Nava Paridhan</p>
            </div>

            <!-- Content -->
            <div class="content">
              <p class="greeting">
                Hi <strong>${shippingInfo.firstName} ${shippingInfo.lastName}</strong>, 👋
              </p>
              <p style="color: #6b7280; margin-bottom: 20px;">
                Great news! Your order has been successfully placed and we're getting it ready for shipment. You'll receive another email once your order ships.
              </p>

              <!-- Order Number -->
              <div class="order-number-box">
                <p>Your Order Number</p>
                <h2>${orderNumber}</h2>
              </div>

              <!-- Order Items -->
              <h3 class="section-title">📦 Order Details</h3>
              ${cartItems.map((item: any) => `
                <div class="item">
                  <div class="item-name">${item.name}</div>
                  <div class="item-details">
                    Size: ${item.size} • Color: ${item.color} • Quantity: ${item.quantity}
                  </div>
                  <div class="item-price">₹${item.price.toLocaleString('en-IN')}</div>
                </div>
              `).join('')}

              <!-- Total -->
              <div class="total-box">
                <p>Total Amount Paid</p>
                <h3>₹${total.toLocaleString('en-IN')}</h3>
              </div>

              <!-- Shipping Address -->
              <h3 class="section-title">🚚 Shipping Address</h3>
              <div class="address-box">
                <p>
                  <strong>${shippingInfo.firstName} ${shippingInfo.lastName}</strong><br>
                  ${shippingInfo.address}${shippingInfo.apartment ? ', ' + shippingInfo.apartment : ''}<br>
                  ${shippingInfo.city}, ${shippingInfo.state} - ${shippingInfo.pincode}<br>
                  ${shippingInfo.country}<br><br>
                  📞 ${shippingInfo.phone}<br>
                  ✉️ ${shippingInfo.email}
                </p>
              </div>

              <!-- Next Steps -->
              <div class="next-steps">
                <h4>📋 What Happens Next?</h4>
                <ul>
                  <li>We'll send you a shipping confirmation email with tracking details</li>
                  <li>Estimated delivery: 7-10 business days</li>
                  <li>Track your order anytime from your account dashboard</li>
                  <li>Need help? Our support team is here for you!</li>
                </ul>
              </div>
            </div>

            <!-- Footer -->
            <div class="footer">
              <p><strong>Need Help?</strong></p>
              <p>Contact us at <a href="mailto:support@navaparidhan.com">support@navaparidhan.com</a></p>
              <p style="margin-top: 20px; font-size: 12px;">
                © ${new Date().getFullYear()} Nava Paridhan. All rights reserved.
              </p>
              <div class="social-links">
                <a href="#">Instagram</a> • 
                <a href="#">Facebook</a> • 
                <a href="#">Twitter</a>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error('Email error:', error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('API error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}