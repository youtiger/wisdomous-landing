import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // For now, we'll store in Clerk's user metadata when sign-ups are enabled
    // In production, you might want to use a database or email service
    
    // Since Clerk sign-ups are disabled, we'll just return success
    // You can integrate with your preferred email service or database here
    console.log('Waitlist submission:', email);

    return NextResponse.json({
      success: true,
      message: 'Successfully joined the waitlist!'
    });
  } catch (error) {
    console.error('Waitlist error:', error);
    return NextResponse.json(
      { error: 'Failed to join waitlist' },
      { status: 500 }
    );
  }
}