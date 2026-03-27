import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, orderNumber, status, trackingId } = await request.json();

    // TODO: Integrate with email service (SendGrid, Resend, etc.)
    
    const emailContent = `
      Dear Customer,
      
      Your order ${orderNumber} status has been updated to: ${status}
      
      ${trackingId ? `Tracking ID: ${trackingId}` : ''}
      
      Track your order: ${process.env.NEXT_PUBLIC_BASE_URL}/orders
      
      Thank you for shopping with Nava Paridhan!
    `;

    // Send email here
    console.log('Sending email:', emailContent);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}