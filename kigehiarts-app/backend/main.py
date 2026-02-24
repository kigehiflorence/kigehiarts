from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----- DATABASE MOCK -----

services = [
    {
        "id": 1,
        "name": "Professional Makeup",
        "price": 5000,
        "image": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
        "id": 2,
        "name": "Traditional Makeup",
        "price": 7000,
        "image": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f"
    },
    {
        "id": 3,
        "name": "Basic Makeup",
        "price": 3000,
        "image": "https://images.unsplash.com/photo-1500840216050-6ffa99d75160"
    },
    {
        "id": 4,
        "name": "Bridal Makeup",
        "price": 12000,
        "image": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
    },
]

bookings = []

class Booking(BaseModel):
    service_id: int
    date: str
    time: str

@app.get("/")
def home():
    return {"message": "KigehiArts API running"}

@app.get("/services")
def get_services():
    return services

@app.post("/book")
def create_booking(booking: Booking):
    bookings.append(booking)
    return {"message": "Booking successful"}
