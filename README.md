# XchangeMind – Peer-to-Peer Skill Exchange Platform for Students

**Learn Together. Teach Together. Grow Together.**

XchangeMind is a peer-to-peer skill exchange platform designed to help students learn, teach, and share knowledge with one another without depending entirely on expensive courses or external training platforms.

The platform allows students to create profiles, showcase skills they can teach, discover skills they want to learn, connect with suitable peers, and schedule online learning sessions.

XchangeMind creates a mutually beneficial learning ecosystem where students can earn through teaching, gain practical teaching experience, improve their placement profiles, and develop new skills through peer-to-peer learning.

The platform also incorporates secure advance payments, verified ratings, reward-based feedback, transparent cancellation policies, and privacy-focused communication to establish trust between students.

---

## Table of Contents

- [Problem Statement](#problem-statement)
- [Our Solution](#our-solution)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [Implementation Status](#implementation-status)
- [How XchangeMind Works](#how-xchangemind-works)
- [User Roles](#user-roles)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Application Structure](#application-structure)
- [Database Design](#database-design)
- [Application Workflow](#application-workflow)
- [API Structure](#api-structure)
- [Payment and Revenue Model](#payment-and-revenue-model)
- [Security and Privacy](#security-and-privacy)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Future Enhancements](#future-enhancements)
- [Project Vision](#project-vision)

---

## Problem Statement

Students often struggle to access quality learning resources because of expensive courses, limited mentorship opportunities, and a lack of practical knowledge-sharing platforms.

At the same time, many students possess valuable technical and creative skills but have limited opportunities to teach others, gain teaching experience, or monetize their knowledge.

Existing learning platforms generally focus on instructor-to-student education rather than enabling students to learn from and teach one another.

This creates an opportunity for a collaborative platform where knowledge becomes an exchange rather than a one-way transaction.

## Our Solution

XchangeMind addresses this problem by introducing a student-centered skill exchange ecosystem.

Students can register on the platform and maintain two types of skill profiles:

- **Skills I Can Teach:** Skills in which a student has sufficient knowledge to guide others.
- **Skills I Want to Learn:** Skills a student wants to acquire or improve.

The platform identifies suitable learning opportunities by comparing these skill preferences.

Students can choose between available skill exchange opportunities and paid learning sessions.

Through this model:

- Teachers gain practical teaching experience and potential earnings.
- Learners gain affordable access to peer-based learning.
- Both participants build their skills and professional profiles.
- The platform generates revenue through a small commission on eligible paid sessions.

## Project Objectives

1. Build an accessible peer-to-peer learning ecosystem for students.
2. Encourage collaborative learning and knowledge sharing.
3. Provide students with opportunities to earn by teaching.
4. Make skill development more affordable and accessible.
5. Establish trust through verified ratings and transparent policies.
6. Protect user identities and personal contact information.
7. Create a sustainable revenue model through session-based commissions.

---

## Key Features

### 1. Student Registration and Profile Management

Students can create accounts and build personalized profiles containing:

- Name and profile information.
- College or university information.
- Skills they can teach.
- Skills they want to learn.
- Experience and skill descriptions.
- Teaching availability.
- Ratings and completed sessions.

### 2. Dual Skill System

Every student can participate as both a teacher and a learner.

**Example:**

| Student | Can Teach | Wants to Learn |
|---|---|---|
| Student A | Python, SQL | Graphic Design |
| Student B | Graphic Design, UI/UX | Python |
| Student C | Java, DSA | SQL |

The platform identifies potential matches based on teaching and learning preferences.

### 3. Intelligent Skill Matching

The matching system compares:

- Teaching skills.
- Learning interests.
- Availability.
- Session preferences.
- Ratings and experience.
- Budget, where applicable.

The objective is to recommend relevant students instead of requiring users to search manually through every profile.

### 4. Session Scheduling

Students can:

- View available teaching slots.
- Select preferred dates and times.
- Choose session duration.
- Request or confirm bookings.
- View upcoming and previous sessions.
- Receive booking notifications.

### 5. Secure Advance Payments

Paid sessions support advance payments through an integrated payment gateway.

The system verifies transactions before confirming paid bookings.

Payment information and transaction references are handled securely through the payment provider.

### 6. Transparent Cancellation Policy

XchangeMind follows a predefined cancellation policy:

- Cancellation after booking confirmation: 50% refund.
- The remaining 50% is retained according to the platform's cancellation rules.
- Refund processing is handled through the payment gateway.
- Cancellation status and refund records remain available in the booking history.

The exact refund calculation, including platform fees, is determined by the applicable booking policy.

### 7. Verified Ratings and Reviews

Only students with eligible completed and attendance-verified sessions can submit ratings.

Verification includes:

- Checking the booking record.
- Confirming the learner's identity.
- Verifying attendance.
- Preventing duplicate reviews.
- Associating the review with the relevant teacher and session.

This helps prevent fake ratings and improves platform credibility.

### 8. Rating-Based Rewards

Students who submit eligible reviews receive a discount on their next paid booking.

- Rewards range from 2% to 5%.
- Rewards are issued only after successful review verification.
- Each reward has a unique identifier.
- Rewards are subject to expiry and redemption rules.
- A reward can be redeemed according to platform eligibility conditions.

### 9. New Teacher Boost

New teachers without ratings receive additional visibility and promotional benefits.

- New teachers receive a discounted introductory session price.
- They receive 100% of the eligible session amount during the introductory boost period.
- Platform commission is waived for qualifying sessions.
- The boost ends when predefined eligibility conditions are met.

This helps new teachers build their reputation without competing immediately against highly rated profiles.

### 10. Privacy by Design

XchangeMind prioritizes user privacy.

- Personal phone numbers are not publicly displayed.
- Email addresses are not shared between students.
- Private user information is protected through backend authorization.
- In-app communication is preferred over exchanging personal contact information.
- Session links are accessible only to authorized participants.
- APIs expose only the information required for each operation.

### 11. Dual-Benefit Learning Ecosystem

XchangeMind provides value to both participants.

**For Teachers:**
- Earn through teaching.
- Gain practical teaching experience.
- Improve communication and mentoring skills.
- Build a verified teaching profile.
- Strengthen placement portfolios.

**For Learners:**
- Access affordable learning opportunities.
- Learn directly from fellow students.
- Discover new skills.
- Receive structured peer guidance.
- Prepare for academic and professional goals.

---

## Implementation Status

The sections above describe the full product vision. This table labels what exists in the code today, so contributors can tell built features from planned ones.

| Feature | Status | Where it lives |
|---|---|---|
| Student registration and profile management | Done | `backend/src/controllers/authController.js`, `backend/src/controllers/userController.js`, `mobile/src/screens/auth/`, `mobile/src/screens/profile/` |
| Dual skill system (teach / learn) | Done | `teachSkills` / `learnSkills` on `backend/src/models/User.js`, `backend/src/routes/skillRoutes.js`, `mobile/src/screens/skills/` |
| Intelligent skill matching | Partial | `backend/src/services/matchingService.js` matches on teach/learn skill overlap only; availability, ratings and budget are not used yet |
| Session scheduling and bookings | Partial | `backend/src/controllers/bookingController.js` (create, list, confirm, cancel); no availability-slot validation or booking notifications yet |
| Secure advance payments | Partial | `backend/src/controllers/paymentController.js` records payments and the commission split; it is a stub with no Razorpay gateway call or signature verification yet |
| Transparent cancellation policy | Partial | Booking cancellation endpoint plus the 50% calculation in `backend/src/services/refundService.js`; refunds are not processed through a gateway yet |
| Verified ratings and reviews | Partial | `backend/src/controllers/reviewController.js` requires an attended booking and prevents duplicate reviews; there is no endpoint to mark attendance yet |
| Rating-based rewards | Partial | Rewards are issued on review and can be listed/redeemed (`backend/src/controllers/rewardController.js`); applying the discount to a booking payment is not wired yet |
| New teacher boost | Partial | Commission waiver flag in `backend/src/services/paymentService.js`; eligibility, visibility boost and introductory pricing are not implemented yet |
| Privacy by design | Partial | JWT auth, bcrypt password hashing, and matching results exclude password/email; in-app chat and session links do not exist yet |
| Admin panel | Planned | Admin role and `backend/src/middleware/adminMiddleware.js` exist, but the middleware is not mounted and there are no admin routes or screens |
| Push notifications | Planned | `backend/src/models/Notification.js` and `backend/src/services/notificationService.js` exist, but the service is not imported anywhere and there is no Firebase code |
| In-app chat | Planned | Socket.IO is set up in `backend/src/sockets/index.js` with join rooms only; no message events or chat screens yet |
| Video sessions | Planned | No Jitsi Meet or session-link code yet |

External services follow the same rule in the Technology Stack table below: a service is only labelled Done when the code actually calls it.

## How XchangeMind Works

The application follows a simple learning and teaching cycle.

1. A student registers and creates a profile.
2. The student adds skills they can teach and skills they want to learn.
3. The platform recommends suitable students.
4. The learner explores teacher profiles and available sessions.
5. The learner selects a suitable session.
6. For paid sessions, advance payment is completed.
7. The booking is confirmed.
8. Both participants attend the online session.
9. Attendance is verified.
10. The learner submits a rating and review.
11. The learner receives an eligible discount reward.
12. The teacher earns payment and improves their teaching reputation.

---

## User Roles

### Student

Every registered student can operate in two capacities.

**Teacher:**
- Create teaching listings.
- Set session prices.
- Manage availability.
- Accept or reject booking requests.
- Conduct learning sessions.
- Track earnings and ratings.

**Learner:**
- Discover skills.
- Search for teachers.
- Book sessions.
- Complete payments.
- Cancel eligible bookings.
- Submit verified reviews.
- Redeem rewards.

### Administrator

The administrator manages platform operations.

Responsibilities include:

- Managing student accounts.
- Monitoring reported users.
- Reviewing suspicious activities.
- Managing platform commissions.
- Monitoring transactions and refunds.
- Managing promotional rules.
- Resolving disputes.
- Maintaining platform security.

---

## Technology Stack

XchangeMind uses a modern JavaScript-based full-stack architecture.

| Layer | Technology | Purpose | Status |
|---|---|---|---|
| Mobile Application | React Native | Cross-platform mobile development | Done |
| Mobile Framework | Expo | Development and application builds | Done |
| Navigation | React Navigation | Screen navigation | Done |
| Backend | Node.js | Server-side runtime | Done |
| API Framework | Express.js | REST API development | Done |
| Database | MongoDB | Persistent data storage | Done |
| ODM | Mongoose | Database schema and operations | Done |
| Authentication | JWT | Secure user authentication | Done |
| Password Security | bcrypt | Password hashing | Done |
| Real-Time Communication | Socket.IO | Live notifications and messaging | Partial — connection rooms only, no messaging yet |
| Payment Gateway | Razorpay | Online payments and refunds | Planned — package installed, not called yet |
| Push Notifications | Firebase Cloud Messaging | Mobile push notifications | Planned — no Firebase code yet |
| Video Sessions | Jitsi Meet | Online learning sessions | Planned — no video session code yet |
| Image Storage | Cloudinary | Profile image storage | Planned — config file exists, nothing imports it yet |
| API Testing | Postman | API development and testing | In use for manual API testing |
| Version Control | Git and GitHub | Source code management | In use |

---

## System Architecture

XchangeMind follows a client-server architecture.

The mobile application communicates with the backend through REST APIs. The backend handles authentication, business logic, matching, bookings, payments, reviews, and reward management.

MongoDB stores application data, while external services handle payments, notifications, and online sessions.

### Architecture Overview

```text
             STUDENT / ADMIN
                    |
                    |
          React Native + Expo
               MOBILE APP
                    |
                    |
              REST APIs
                    |
           Node.js + Express
               BACKEND
                    |
       +------------+------------+
       |            |            |
       |            |            |
 Authentication  Business    Real-Time
    (JWT)          Logic      (Socket.IO)
                     |
          +----------+----------+
          |          |          |
          |          |          |
       Matching   Booking    Payments
          |          |          |
          +----------+----------+
                     |
                 MongoDB
                     |
          +----------+----------+
          |          |          |
       Razorpay   Firebase    Jitsi
       Payments   Push        Sessions
                  Alerts
```

---

## Application Structure

The project is organized into two main applications: the mobile frontend and the backend server.

```text
XchangeMind/
│
├── mobile/
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── cards/
│   │   │   └── forms/
│   │   │
│   │   ├── screens/
│   │   │   ├── auth/
│   │   │   ├── home/
│   │   │   ├── profile/
│   │   │   ├── skills/
│   │   │   ├── bookings/
│   │   │   ├── payments/
│   │   │   ├── reviews/
│   │   │   └── notifications/
│   │   │
│   │   ├── navigation/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── utils/
│   │   └── constants/
│   │
│   ├── App.js
│   ├── app.json
│   └── package.json
│
├── backend/
│   │
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── cloudinary.js
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Skill.js
│   │   │   ├── Booking.js
│   │   │   ├── Payment.js
│   │   │   ├── Review.js
│   │   │   ├── Reward.js
│   │   │   └── Notification.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   ├── skillController.js
│   │   │   ├── bookingController.js
│   │   │   ├── paymentController.js
│   │   │   ├── reviewController.js
│   │   │   └── rewardController.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   ├── skillRoutes.js
│   │   │   ├── bookingRoutes.js
│   │   │   ├── paymentRoutes.js
│   │   │   ├── reviewRoutes.js
│   │   │   └── rewardRoutes.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── adminMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   │
│   │   ├── services/
│   │   │   ├── matchingService.js
│   │   │   ├── paymentService.js
│   │   │   ├── refundService.js
│   │   │   ├── rewardService.js
│   │   │   └── notificationService.js
│   │   │
│   │   ├── sockets/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Database Design

MongoDB is used to maintain application data through separate collections.

### 1. Users Collection

Stores student and administrator information.

Important fields:

- _id
- name
- email
- password
- college
- role
- teachSkills
- learnSkills
- profileImage
- availability
- averageRating
- createdAt

### 2. Skills Collection

Stores individual skill listings.

Important fields:

- _id
- teacherId
- skillName
- category
- description
- experienceLevel
- sessionPrice
- sessionDuration
- isActive

### 3. Bookings Collection

Maintains session scheduling and booking information.

Important fields:

- _id
- learnerId
- teacherId
- skillId
- sessionDate
- startTime
- duration
- bookingStatus
- attendanceStatus
- paymentStatus
- cancellationStatus

### 4. Payments Collection

Maintains transaction records.

Important fields:

- _id
- bookingId
- learnerId
- teacherId
- amount
- platformCommission
- teacherEarning
- paymentGateway
- transactionId
- paymentStatus
- refundAmount

### 5. Reviews Collection

Stores verified feedback.

Important fields:

- _id
- bookingId
- learnerId
- teacherId
- rating
- comment
- isVerified
- createdAt

### 6. Rewards Collection

Stores discounts earned through verified reviews.

Important fields:

- _id
- userId
- reviewId
- discountPercentage
- rewardCode
- expiryDate
- isRedeemed

### 7. Notifications Collection

Stores user notifications.

Important fields:

- _id
- userId
- title
- message
- notificationType
- isRead
- createdAt

---

## Application Workflow

### Skill Matching Flow

```text
Student Registration
        |
        v
Add Teaching Skills
        |
        v
Add Learning Interests
        |
        v
Search Matching Skills
        |
        v
Compare Teacher and Learner Skills
        |
        v
Display Relevant Profiles
        |
        v
Select Teacher
```

### Booking and Payment Flow

```text
Select Teacher
      |
      v
Choose Available Slot
      |
      v
Create Booking Request
      |
      v
Teacher Confirms Booking
      |
      v
Learner Completes Payment
      |
      v
Backend Verifies Payment
      |
      v
Booking Confirmed
      |
      v
Attend Online Session
```

### Review and Reward Flow

```text
Session Completed
        |
        v
Verify Attendance
        |
        v
Enable Review Option
        |
        v
Submit Rating
        |
        v
Validate Booking and Review
        |
        v
Generate Discount Reward
        |
        v
Apply Reward to Next Eligible Booking
```

---

## API Structure

The backend exposes REST APIs for communication with the mobile application.

| Module | Endpoint | Method | Purpose |
|---|---|---|---|
| Authentication | /api/auth/register | POST | Register student |
| Authentication | /api/auth/login | POST | Login |
| Authentication | /api/auth/logout | POST | Logout |
| Users | /api/users/profile | GET | Fetch profile |
| Users | /api/users/profile | PUT | Update profile |
| Skills | /api/skills | POST | Add teaching skill |
| Skills | /api/skills | GET | Get available skills |
| Skills | /api/skills/matches | GET | Find matching students |
| Bookings | /api/bookings | POST | Create booking |
| Bookings | /api/bookings | GET | Fetch bookings |
| Bookings | /api/bookings/:id/confirm | PATCH | Confirm booking |
| Bookings | /api/bookings/:id/cancel | PATCH | Cancel booking |
| Payments | /api/payments/create-order | POST | Create payment order (stub — no gateway call yet) |
| Payments | /api/payments/verify | POST | Verify payment (stub — no gateway call yet) |
| Reviews | /api/reviews | POST | Submit review |
| Rewards | /api/rewards | GET | View earned rewards |
| Rewards | /api/rewards/redeem | POST | Redeem discount |

All protected endpoints require authentication and appropriate authorization.

---

## Payment and Revenue Model

XchangeMind follows a transaction-based revenue model.

The platform earns a small commission from eligible paid sessions.

**Example:**

Suppose a teacher charges ₹500 for a session and the platform commission is 10%.

| Description | Amount |
|---|---:|
| Session price | ₹500 |
| Platform commission | ₹50 |
| Teacher earning | ₹450 |

For eligible new teachers, the platform temporarily waives its commission.

For cancellation after confirmation, the predefined 50% refund policy is applied to the eligible payment amount.

The payment system must maintain transaction records, payment verification, refund status, and teacher earnings separately.

---

## Security and Privacy

Security is a core part of XchangeMind.

The application incorporates the following practices:

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based authorization.
- Input validation and sanitization.
- Protected API endpoints.
- Server-side payment verification.
- Payment webhook signature verification.
- Secure environment variable management.
- Restricted access to private booking information.
- Prevention of unauthorized reviews.
- Prevention of duplicate reward redemption.
- Rate limiting for sensitive endpoints.
- No public exposure of personal contact information.

Sensitive payment operations, commission calculations, refund eligibility, and reward generation are controlled by the backend rather than trusted to the mobile application.

---

## Getting Started

Follow these instructions to run XchangeMind on your local development environment.

### Prerequisites

Install the following tools:

- Node.js (LTS version)
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git
- Expo Go on an Android/iOS device
- VS Code (recommended)

For Android emulator testing, Android Studio and an appropriately configured emulator are also recommended.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/XchangeMind.git
```

Navigate into the project:

```bash
cd XchangeMind
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory using `.env.example` as a reference.

### 3. Configure Environment Variables

Example backend configuration:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=mongodb://127.0.0.1:27017/xchangemind

JWT_SECRET=your_jwt_secret

CLIENT_URL=http://localhost:8081

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

FIREBASE_PROJECT_ID=your_firebase_project_id
```

Never commit your actual `.env` file or expose API secrets in the mobile application.

## Running the Application

With dependencies installed and environment variables configured, start the backend and the Expo development server:

### 4. Start the Backend Server

```bash
npm run dev
```

The backend server should be available at:

```text
http://localhost:5000
```

### 5. Set Up the Mobile Application

Open another terminal and navigate to the project root:

```bash
cd XchangeMind/mobile
```

Install dependencies:

```bash
npm install
```

Configure the backend API base URL in the mobile application.

For a physical mobile device, use your computer's local network IP address instead of `localhost`.

Example:

```text
http://192.168.1.5:5000/api
```

Both devices must be connected to a network that allows communication between them.

### 6. Start the Expo Development Server

```bash
npx expo start
```

You can then:

- Scan the QR code using Expo Go.
- Open the application on an Android emulator.
- Open the application on an iOS simulator (macOS required).

---

## Environment Variables

The project uses environment variables to separate configuration from source code.

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | JWT signing secret |
| CLIENT_URL | Development client origin |
| RAZORPAY_KEY_ID | Payment gateway public key |
| RAZORPAY_KEY_SECRET | Payment gateway secret |
| CLOUDINARY_CLOUD_NAME | Cloudinary account name |
| CLOUDINARY_API_KEY | Cloudinary API key |
| CLOUDINARY_API_SECRET | Cloudinary API secret |
| FIREBASE_PROJECT_ID | Firebase project identifier |

Additional variables may be required when integrating video sessions, email services, and push notifications.

---

## Future Enhancements

XchangeMind can be extended with additional capabilities:

1. **AI-Based Skill Recommendations:** Recommend teachers and learning opportunities based on student interests, experience, and learning goals.
2. **Smart Matching Algorithm:** Improve matching using availability, ratings, skill levels, and learning preferences.
3. **Learning Progress Tracking:** Allow students to monitor their learning journey and completed sessions.
4. **Digital Skill Certificates:** Generate certificates for verified learning milestones.
5. **Student Achievement Profiles:** Showcase teaching experience, completed sessions, and earned rewards.
6. **In-App Chat:** Enable secure communication between teachers and learners.
7. **Advanced Analytics:** Provide teachers with earnings, session statistics, and rating insights.
8. **College-Based Communities:** Enable students from the same institution to discover and collaborate with one another.

---

## Project Vision

XchangeMind aims to make learning collaborative, affordable, and accessible by transforming students from passive learners into active contributors.

It creates an environment where everyone has something valuable to teach and something new to learn.

By combining peer-to-peer education, secure transactions, verified feedback, and practical teaching opportunities, XchangeMind aims to build a community where knowledge is shared, skills are strengthened, and students grow together.

**XchangeMind – Exchange Skills. Expand Minds.**
