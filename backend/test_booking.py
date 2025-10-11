#!/usr/bin/env python3

import os
import sys
import asyncio
from pathlib import Path

# Add the backend directory to Python path
sys.path.insert(0, str(Path(__file__).parent))

from dotenv import load_dotenv
import resend
from datetime import datetime, timezone

# Load environment variables
load_dotenv('.env')

# Configure Resend
resend.api_key = os.environ.get('RESEND_API_KEY')

async def test_email_service():
    """Test the email service functionality"""
    
    # Mock booking data
    booking_data = {
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '555-1234',
        'service': 'Web Development',
        'date': '2024-01-15',
        'time': '10:00 AM',
        'message': 'This is a test booking for email functionality'
    }
    
    booking_id = 'test-booking-123'
    
    try:
        # Send email notification
        recipient_email = os.environ.get('RECIPIENT_EMAIL', 'info@originalmultimedia.com')
        sender_email = os.environ.get('SENDER_EMAIL', 'bookings@originalmultimedia.com')
        
        email_html = f"""
        <html>
            <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background: #000000; color: #FFFFFF; padding: 30px; border: 2px solid #00FFFF;">
                    <h1 style="color: #00FFFF; margin: 0 0 20px 0;">New Booking Submission (TEST)</h1>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);">
                        <h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Customer Information</h2>
                        <p><strong style="color: #00FFFF;">Name:</strong> {booking_data['name']}</p>
                        <p><strong style="color: #00FFFF;">Email:</strong> {booking_data['email']}</p>
                        <p><strong style="color: #00FFFF;">Phone:</strong> {booking_data['phone']}</p>
                    </div>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);">
                        <h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Booking Details</h2>
                        <p><strong style="color: #00FFFF;">Service:</strong> {booking_data['service']}</p>
                        <p><strong style="color: #00FFFF;">Date:</strong> {booking_data['date']}</p>
                        <p><strong style="color: #00FFFF;">Time:</strong> {booking_data['time']}</p>
                    </div>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);">
                        <h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Additional Information</h2>
                        <p>{booking_data['message']}</p>
                    </div>
                    
                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.2);">
                        <p style="color: rgba(255, 255, 255, 0.7); font-size: 14px;">Booking ID: {booking_id}</p>
                        <p style="color: rgba(255, 255, 255, 0.7); font-size: 14px;">Submitted: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S UTC')}</p>
                    </div>
                </div>
            </body>
        </html>
        """
        
        params = {
            "from": sender_email,
            "to": [recipient_email],
            "subject": f"TEST - New Booking: {booking_data['service']} - {booking_data['name']}",
            "html": email_html,
        }
        
        print(f"Sending test email from {sender_email} to {recipient_email}")
        email_result = resend.Emails.send(params)
        print(f"Email sent successfully: {email_result}")
        return True
        
    except Exception as e:
        print(f"Error sending email: {str(e)}")
        return False

if __name__ == "__main__":
    success = asyncio.run(test_email_service())
    if success:
        print("✅ Email service test completed successfully!")
    else:
        print("❌ Email service test failed!")