# 📈 Subscription Tracker API

A production-ready **subscription management REST API** built with **Node.js, Express.js, and MongoDB** that enables users to securely manage subscriptions, track renewal cycles, and receive automated reminder emails through reliable serverless workflows.

This project demonstrates modern backend engineering practices including **REST API architecture, JWT authentication, database modeling, background job processing, workflow automation, API security, and transactional email delivery**.

### 🌍 Live Deployment
**API Base URL:** [https://subscription-tracker-50n7.onrender.com/](https://subscription-tracker-50n7.onrender.com/) *(Hosted on Render)*

---

# 🚀 Project Overview

Managing recurring subscriptions requires more than basic CRUD operations. This backend system provides a complete subscription lifecycle management solution with automated renewal tracking.

The application allows users to:

* Create and manage subscriptions
* Securely authenticate accounts
* Track upcoming renewal dates
* Receive automated reminder emails
* Protect APIs from abuse
* Process background tasks asynchronously

The architecture separates **real-time API requests** from **long-running background operations**, allowing the system to scale efficiently.

---

# ✨ Key Features

## 🔐 Authentication & Authorization

Secure user authentication implemented using industry-standard practices.

### Features

* JWT-based authentication
* Secure cookie/header token handling
* Password hashing with bcrypt.js
* Protected routes
* User-specific resource access

### Security Benefits

* Prevents unauthorized access
* Protects user credentials
* Enables scalable stateless authentication

---

# 💳 Subscription Management

Complete subscription lifecycle management.

### Supported Operations

* Create subscriptions
* View user subscriptions
* Update subscription information
* Delete subscriptions
* Track renewal dates
* Manage subscription status

### Subscription Information

Each subscription stores:

* Service/provider name
* Subscription category
* Price
* Currency
* Billing frequency
* Payment method
* Start date
* Renewal date
* Status

MongoDB with Mongoose provides:

* Schema validation
* Data consistency
* Optimized queries
* Relationship management

---

# ⚙️ Background Workflows & Automation

## Powered by Upstash Workflow

The application uses **Upstash Workflow** to execute long-running background tasks without blocking the Express server.

Instead of maintaining traditional cron servers or worker processes, workflows are executed in a serverless environment.

---

## 🔔 Automated Renewal Reminder System

When a subscription is created, a workflow is triggered.

The workflow automatically schedules reminders:

```
Subscription Created
          |
          ↓
Upstash Workflow Triggered
          |
          ↓
Wait Until Reminder Date
          |
          ↓
7 Days Before Renewal
          |
          ↓
5 Days Before Renewal
          |
          ↓
2 Days Before Renewal
          |
          ↓
1 Day Before Renewal
          |
          ↓
Renewal Date
```

---

## Why Upstash Workflow?

Traditional background workers require:

* Dedicated servers
* Queue management
* Manual retry handling
* Scheduler maintenance

Upstash Workflow provides:

✅ Durable execution
✅ Automatic retries
✅ Serverless scheduling
✅ Sleep and resume functionality
✅ Failure recovery

This allows reliable execution of delayed tasks without increasing API complexity.

---

# 📧 Automated Email Notifications

Email delivery is implemented using **Nodemailer** with dynamic HTML templates.

The workflow automatically sends personalized subscription reminders.

Email includes:

* User name
* Subscription provider
* Renewal date
* Subscription amount
* Billing information
* Reminder message

---

## Email Preview

![Subscription Renewal Email](./screenshots/email-reminder.png)

---

# 🛡️ API Security & Rate Limiting

Implemented **Arcjet middleware** to protect API endpoints from abuse.

Security features:

* Request validation
* Rate limiting
* Bot detection
* Suspicious request filtering

---

## Rate Limiting Demonstration

![Rate Limiting Protection](./screenshots/rate-limit.png)

---

# 🏗️ System Architecture

```
                     Client
                       |
                       |
                       ↓
                Express REST API
                       |
          ----------------------------
          |                          |
          ↓                          ↓
      MongoDB                 Upstash Workflow
          |                          |
          |                          ↓
          |                  Background Jobs
          |                          |
          ↓                          ↓
 Subscription Data             Nodemailer
                                      |
                                      ↓
                              Email Notification
```

---

# 🛠️ Technology Stack

## Backend

* Node.js
* Express.js

## Database

* MongoDB
* Mongoose ODM

## Authentication

* JSON Web Token (JWT)
* bcrypt.js

## Background Processing

* Upstash Workflow

## Email Service

* Nodemailer
* SMTP

## Security

* Arcjet Middleware

## Utilities

* Day.js

---

# 📂 Project Structure

```
src
│
├── controllers
│   ├── auth.controller.js
│   ├── subscription.controller.js
│   ├── user.controller.js
│   └── workflow.controller.js
│
├── models
│   ├── user.model.js
│   └── subscription.model.js
│
├── routes
│   └── api routes
│
├── middleware
│   ├── authentication
│   ├── error handling
│   └── security
│
├── utils
│   ├── email-template.js
│   └── send-email.js
│
├── database
│   └── MongoDB configuration
│
└── app.js
```

---

# ⚡ Getting Started

## Prerequisites

Before running the project, install:

* Node.js v18+
* MongoDB database
* SMTP email credentials
* Upstash Workflow account

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd subscription-tracker-api
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create:

```
.env.development.local
```

Add:

```env
PORT=3000

MONGO_DB_URI=your_mongodb_connection

JWT_SECRET=your_secret_key

UPSTASH_WORKFLOW_URL=your_workflow_url
UPSTASH_TOKEN=your_token

SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_USER=your_email
SMTP_PASSWORD=your_password
```

---

# Running the Application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

---

# 📌 API Capabilities

## Authentication

```
POST /api/v1/auth/sign-up
POST /api/v1/auth/sign-in
POST /api/v1/auth/sign-out
```

## Users

```
GET /api/v1/users
```

## Subscriptions

```
POST   /api/v1/subscriptions
GET    /api/v1/subscriptions
PATCH  /api/v1/subscriptions/:id
DELETE /api/v1/subscriptions/:id
```

---

# 🧠 Engineering Highlights

This project demonstrates experience with:

✅ Designing scalable REST APIs
✅ Implementing secure authentication systems
✅ Modeling relational data in MongoDB
✅ Creating asynchronous background workflows
✅ Building automated email pipelines
✅ Implementing API security controls
✅ Handling scheduled tasks using serverless architecture
✅ Writing modular and maintainable backend code

---

# 📸 Demo Screenshots

## Subscription Reminder Email

![Email Notification]
![Email](<Screenshot from 2026-07-08 22-24-41.png>)

## API Protection

![Rate Limiting && Bot Detection](![ratelimiting ](image.png))

---

# 🔮 Future Improvements

Possible enhancements:

* Payment gateway integration
* Subscription analytics dashboard
* OAuth authentication
* Docker containerization
* CI/CD deployment pipeline
* Swagger API documentation
* Admin dashboard
* Mobile application support
* Push notifications

---

# 👨‍💻 Author

Built as a backend engineering portfolio project focused on scalable API development, workflow automation, and production-ready application architecture.

---

⭐ If you found this project useful, consider giving it a star!
