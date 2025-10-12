from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional
import os
import uuid
from datetime import datetime, timezone
import resend

# Initialize FastAPI
app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Resend
resend.api_key = os.environ.get('RESEND_API_KEY', '')

# Models
class BookingSubmission(BaseModel):
    name: str
    email: EmailStr
    phone: str
    service: str
    date: str
    time: str
    message: Optional[str] = ""

class BookingResponse(BaseModel):
    success: bool
    message: str
    booking_id: str

class GeneralSubmission(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    subject: str
    message: str

class SubmissionResponse(BaseModel):
    success: bool
    message: str
    submission_id: str

# Root endpoint
@app.get("/")
@app.get("/api")
async def root():
    return {"message": "Original Media Production API - Working"}

# Booking endpoint
@app.post("/api/booking", response_model=BookingResponse)
async def submit_booking(booking: BookingSubmission):
    try:
        # Generate booking ID
        booking_id = str(uuid.uuid4())
        
        # Send email notification
        recipient_email = os.environ.get('RECIPIENT_EMAIL', 'info@originalmultimedia.com')
        sender_email = os.environ.get('SENDER_EMAIL', 'bookings@resend.dev')
        
        email_html = f"""
        <html>
            <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background: #000000; color: #FFFFFF; padding: 30px; border: 2px solid #00FFFF;">
                    <h1 style="color: #00FFFF; margin: 0 0 20px 0;">New Booking Submission</h1>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);">
                        <h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Customer Information</h2>
                        <p><strong style="color: #00FFFF;">Name:</strong> {booking.name}</p>
                        <p><strong style="color: #00FFFF;">Email:</strong> {booking.email}</p>
                        <p><strong style="color: #00FFFF;">Phone:</strong> {booking.phone}</p>
                    </div>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);">
                        <h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Booking Details</h2>
                        <p><strong style="color: #00FFFF;">Service:</strong> {booking.service}</p>
                        <p><strong style="color: #00FFFF;">Date:</strong> {booking.date}</p>
                        <p><strong style="color: #00FFFF;">Time:</strong> {booking.time}</p>
                    </div>
                    
                    {f'<div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);"><h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Additional Information</h2><p>{booking.message}</p></div>' if booking.message else ''}
                    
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
            "subject": f"New Booking: {booking.service} - {booking.name}",
            "html": email_html,
        }
        
        email_result = resend.Emails.send(params)
        
        return BookingResponse(
            success=True,
            message="Booking submitted successfully! We'll contact you shortly.",
            booking_id=booking_id
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process booking: {str(e)}")

@app.post("/api/submit", response_model=SubmissionResponse)
async def submit_general(submission: GeneralSubmission):
    try:
        # Generate submission ID
        submission_id = str(uuid.uuid4())
        
        # Send email notification
        recipient_email = os.environ.get('RECIPIENT_EMAIL', 'john@originalmultimedia.com')
        sender_email = os.environ.get('SENDER_EMAIL', 'bookings@resend.dev')
        
        email_html = f"""
        <html>
            <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background: #000000; color: #FFFFFF; padding: 30px; border: 2px solid #FF0000;">
                    <h1 style="color: #FF0000; margin: 0 0 20px 0;">New Submission - Submit Now Form</h1>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);">
                        <h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Contact Information</h2>
                        <p><strong style="color: #00FFFF;">Name:</strong> {submission.name}</p>
                        <p><strong style="color: #00FFFF;">Email:</strong> {submission.email}</p>
                        {f'<p><strong style="color: #00FFFF;">Phone:</strong> {submission.phone}</p>' if submission.phone else ''}
                    </div>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);">
                        <h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Subject</h2>
                        <p style="font-size: 16px; font-weight: bold;">{submission.subject}</p>
                    </div>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 255, 255, 0.1);">
                        <h2 style="color: #00FFFF; font-size: 18px; margin: 0 0 15px 0;">Message</h2>
                        <p style="white-space: pre-wrap;">{submission.message}</p>
                    </div>
                    
                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.2);">
                        <p style="color: rgba(255, 255, 255, 0.7); font-size: 14px;">Submission ID: {submission_id}</p>
                        <p style="color: rgba(255, 255, 255, 0.7); font-size: 14px;">Submitted: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S UTC')}</p>
                    </div>
                </div>
            </body>
        </html>
        """
        
        params = {
            "from": sender_email,
            "to": [recipient_email],
            "subject": f"New Submission: {submission.subject} - {submission.name}",
            "html": email_html,
        }
        
        email_result = resend.Emails.send(params)
        
        return SubmissionResponse(
            success=True,
            message="Submission sent successfully! We'll get back to you soon.",
            submission_id=submission_id
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process submission: {str(e)}")

# Health check
@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "Original Media Production API"}
