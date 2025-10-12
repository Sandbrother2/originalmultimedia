from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Configure Resend
resend.api_key = os.environ.get('RESEND_API_KEY')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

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

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/booking", response_model=BookingResponse)
async def submit_booking(booking: BookingSubmission):
    try:
        # Generate booking ID
        booking_id = str(uuid.uuid4())
        
        # Save booking to database
        booking_data = booking.dict()
        booking_data['id'] = booking_id
        booking_data['created_at'] = datetime.utcnow()
        booking_data['status'] = 'pending'
        
        await db.bookings.insert_one(booking_data)
        
        # Send email notification
        recipient_email = os.environ.get('RECIPIENT_EMAIL', 'john@originalmultimedia.com')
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
                        <p style="color: rgba(255, 255, 255, 0.7); font-size: 14px;">Submitted: {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')}</p>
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
        logging.info(f"Email sent successfully: {email_result}")
        
        return BookingResponse(
            success=True,
            message="Booking submitted successfully! We'll contact you shortly.",
            booking_id=booking_id
        )
        
    except Exception as e:
        logging.error(f"Error processing booking: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to process booking: {str(e)}")

@api_router.post("/submit", response_model=SubmissionResponse)
async def submit_general(submission: GeneralSubmission):
    try:
        # Generate submission ID
        submission_id = str(uuid.uuid4())
        
        # Save submission to database
        submission_data = submission.dict()
        submission_data['id'] = submission_id
        submission_data['created_at'] = datetime.utcnow()
        submission_data['status'] = 'new'
        submission_data['type'] = 'general_submission'
        
        await db.submissions.insert_one(submission_data)
        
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
                        <p style="color: rgba(255, 255, 255, 0.7); font-size: 14px;">Submitted: {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')}</p>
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
        logging.info(f"Submit Now email sent successfully: {email_result}")
        
        return SubmissionResponse(
            success=True,
            message="Submission sent successfully! We'll get back to you soon.",
            submission_id=submission_id
        )
        
    except Exception as e:
        logging.error(f"Error processing submission: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to process submission: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()