import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { amount } = await request.json();

    // Validate amount
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { success: false, error: 'Invalid amount' },
        { status: 400 }
      );
    }

    // Check if Razorpay is configured
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      console.log('⚠️ Razorpay not configured, using test mode');
      
      // Return test order
      return NextResponse.json({
        success: true,
        orderId: 'order_test_' + Date.now(),
        amount: amount * 100,
        currency: 'INR',
        testMode: true,
      });
    }

    // Use Razorpay if configured
    const Razorpay = require('razorpay');
    
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount: amount * 100, // Convert to paise
      currency: 'INR',
      receipt: 'order_rcptid_' + Date.now(),
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      testMode: false,
    });

  } catch (error: any) {
    console.error('❌ Order creation error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Failed to create order',
        details: error.error?.description || ''
      },
      { status: 500 }
    );
  }
}