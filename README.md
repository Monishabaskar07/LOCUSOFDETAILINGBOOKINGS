# LOCUS OF DETAILING – Premium Car Wash Appointment Booking Platform

An appointment booking platform designed for **LOCUS OF DETAILING**, matching its luxury automotive brand identity.

---

## 🌟 Key Features & Visual Signature

1. **Cinematic Maroon McLaren 720S Hero Animation**:
   - High-fidelity butterfly doors opening upward in a dark studio with subtle reflections.
   - Autoplays inline muted on initial site load.
   - Preserves original 16:9 aspect ratio (`object-fit: contain`) with pure black surround.
   - Automatically **freezes on the final frame** with both butterfly doors fully open as the hero visual (no looping, does not restart on scroll).
   - Graceful fallback for browser autoplay policies.

2. **Service and Vehicle Selection**:
   - Choose Detailing, Ceramic Coating, Graphene Coating, PPF, or Sun Film.
   - Open a dedicated service page and start booking with that service preselected.
   - Detailing includes Express Detail, Decontamination, and Full Detail packages.
   - Select a Hatchback, Sedan, SUV, or Premium vehicle class.

3. **Monthly Calendar and Six Daily Time Slots**:
   - Navigate months and select an available Monday-to-Saturday date.
   - Past dates and Sundays are disabled.
   - Six time slots are checked against backend booking records in **Asia/Kolkata (IST)**.

4. **Real-Time Live Availability (Socket.IO)**:
   - When a customer books a time slot, clients viewing that date receive an instantaneous update without page reloads.

5. **Atomic Database Collision Protection**:
   - MongoDB unique compound partial index on `{ appointmentDate: 1, slotId: 1 }` where `bookingStatus: 'BOOKED'`.
   - Two customers cannot reserve the same date and time slot.
   - If a booking is cancelled, its slot is immediately released.

6. **WhatsApp Booking Request and Booking Lookup**:
   - The selected slot is reserved in the backend before opening WhatsApp with a prefilled booking request.
   - Generates a unique human-friendly Booking ID (e.g. `LOD-20261125-B83F`).
   - Client Lookup Modal allows customers to retrieve their booking using their Booking ID and registered mobile number.

7. **WhatsApp Business Cloud API & SMS Notifications**:
   - Sends instant formatted booking alerts to the business owner:
     ```
     NEW BOOKING REQUEST - LOCUS OF DETAILING
     Booking ID: [Booking ID]
     Service: [Selected Service]
     Car Type: [Selected Car Type]
     Appointment Date: [Date]
     Appointment Time: [Time]
     Customer Name: [Customer Name]
     Mobile Number: [Customer Mobile]
     Car Model & Make: [Vehicle]
     Location: [Selected Location]
     Detailed Address: [Address]
     Additional Message: [Optional Instructions]
     ```
   - Configurable channel (`whatsapp`, `sms`, `both`, `mock`).
   - Robust background dispatch ensures notification delivery never interferes with or cancels a successful booking.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Socket.IO Client, Canvas Confetti.
- **Backend**: Node.js (ESM), Express.js, TypeScript, Mongoose, Socket.IO, Express Rate Limit, Zod, Axios.
- **Database**: MongoDB (Atlas / local connection, with automatic fallback in development).
- **Timezone**: Asia/Kolkata (IST).

---

## 📂 Project Structure

```
LOC BOOKING SYSTEM/
├── McLaren_doors_opening_in_studio_e53c6b4f_t0-7.mp4   # Original cinematic hero video asset
├── image.png                                            # Official LOCUS OF DETAILING brand logo
├── package.json                                         # Root runner script
├── README.md
│
├── client/                                              # React + TypeScript + Vite frontend
│   ├── public/
│   │   ├── images/logo.png                              # Brand logo
│   │   ├── images/services/                              # Five service card and detail images
│   │   └── videos/mclaren-hero.mp4                      # Hero video asset
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx                               # Minimal black navbar with brand logo
│   │   │   ├── HeroSection.tsx                          # Autoplay inline 16:9 McLaren video
│   │   │   ├── ServicesSection.tsx                      # Five premium service cards
│   │   │   ├── ServiceDetailPage.tsx                    # Dedicated service pages
│   │   │   ├── WhyChooseUs.tsx                          # Value propositions and booking availability
│   │   │   ├── BookingSection.tsx                       # Smart appointment container
│   │   │   ├── DatePicker.tsx                           # Legacy date picker
│   │   │   ├── CarSlotsDisplay.tsx                      # Legacy top-down car bays
│   │   │   ├── CarSlotItem.tsx                          # Interactive car bay item
│   │   │   ├── CarSilhouetteSvg.tsx                     # Top-down supercar silhouette SVG
│   │   │   ├── BookingForm.tsx                          # Customer & vehicle intake form
│   │   │   ├── BookingSummaryModal.tsx                  # Pre-submission review modal
│   │   │   ├── BookingConfirmationModal.tsx             # Post-booking confirmation pass
│   │   │   ├── BookingLookupModal.tsx                   # Customer booking retrieval portal
│   │   │   └── Footer.tsx                               # Luxury automotive footer
│   │   ├── data/
│   │   │   └── services.ts                              # Shared service details and image mapping
│   │   ├── context/
│   │   │   └── SocketContext.tsx                        # Live Socket.IO connectivity
│   │   ├── services/
│   │   │   └── api.ts                                   # Typed API client
│   │   ├── types/
│   │   │   └── booking.ts                               # Shared TypeScript definitions
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── package.json
│
└── server/                                              # Node.js + Express + TypeScript backend
    ├── src/
    │   ├── config/
    │   │   ├── database.ts                              # Mongoose connection & development fallback
    │   │   ├── env.ts                                   # Validated environment configuration
    │   │   └── slots.ts                                 # Centralized six-slot definitions
    │   ├── controllers/
    │   │   └── appointmentController.ts                 # Availability, atomic booking, verification
    │   ├── middleware/
    │   │   ├── errorHandler.ts                          # Centralized error handler
    │   │   └── rateLimiter.ts                           # Rate limiters
    │   ├── models/
    │   │   └── Appointment.ts                           # Schema with compound unique slot index
    │   ├── routes/
    │   │   └── appointmentRoutes.ts                     # REST endpoints (/api/slots, /api/appointments)
    │   ├── services/
    │   │   ├── notificationService.ts                   # WhatsApp Cloud API & SMS gateway integration
    │   │   └── socketService.ts                         # Socket.IO broadcasting
    │   ├── types/
    │   │   └── index.ts
    │   └── index.ts                                     # Express + HTTP + Socket.IO server
    ├── .env.example
    ├── tsconfig.json
    └── package.json
```

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
Run the installation for root, backend, and frontend:
```bash
# In the project root
npm run install:all
```
Or individually:
```bash
cd server && npm install
cd ../client && npm install
```

### 2. Configure Environment Variables
Inside `server/.env`:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Leave empty for automatic development fallback or provide your MongoDB Atlas/local URI
MONGODB_URI=

BUSINESS_NAME=LOCUS OF DETAILING
BUSINESS_PHONE=+919876543210
BUSINESS_TIMEZONE=Asia/Kolkata

# Notifications: 'mock' (default for testing), 'whatsapp', 'sms', 'both', 'none'
NOTIFICATION_CHANNEL=mock

# WhatsApp Business Cloud API (When deploying live)
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_BUSINESS_RECIPIENT_PHONE=+919876543210

# SMS Gateway (Twilio / MSG91)
SMS_PROVIDER=twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM_PHONE=
```

### 3. Run Development Servers
To start both backend and frontend concurrently:
```bash
npm run dev
```
Or in separate terminals:
- **Backend API**: `cd server && npm run dev` (Runs on `http://localhost:5000`)
- **Frontend Client**: `cd client && npm run dev` (Runs on `http://localhost:5173`)

### 4. Build for Production
```bash
npm run build
```
Runs `tsc` and `vite build` for the client and compiles the backend into `server/dist/`.
Start the production server:
```bash
npm start
```
