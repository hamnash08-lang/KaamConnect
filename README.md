# KaamConnect — Faisalabad Local Services Marketplace

**Connecting Faisalabad with Local Professionals**

KaamConnect is a frontend-based academic project designed to connect customers with local service providers in Faisalabad. It provides a centralized platform where users can discover services, explore provider profiles, submit booking requests, receive quotations, and follow a structured booking confirmation process.

The project demonstrates a three-role marketplace concept involving Customers, Service Providers, and Administrators.

---

## 1. Project Overview

KaamConnect aims to simplify the process of finding local professionals by organizing service categories, provider information, and booking requests in one platform.

The website focuses on localities across Faisalabad and provides separate workflows for customers, service providers, and administrators.

## 2. Main Features

### Customer Features
- Browse available service categories.
- Search for service providers by name or service.
- Filter providers by locality.
- View individual provider profiles and service details.
- Register as a customer.
- Submit service booking requests.
- Find submitted bookings using the registered booking phone number.
- View provider quotations.
- Approve or reject quotations.
- View the Booking Confirmation Fee after approving a quotation.
- Select a demonstration payment method.

### Service Provider Features
- Register as a service provider.
- Submit business and personal contact information.
- Select a service category and locality.
- Add experience and service descriptions.
- Upload a profile picture or business logo.
- Wait for administrator approval.
- Log in through the demonstration provider login workflow.
- Access the Provider Dashboard after approval.
- View assigned booking requests.
- Submit price quotations.
- Edit provider profile information.

### Administrator Features
- Access the demonstration Admin Login.
- View dashboard statistics.
- View registered providers.
- Approve or reject new provider registrations.
- Delete eligible provider records.
- View customer records.
- View booking records.
- Access payment records and management information where implemented.
- Log out of the admin dashboard.

### Booking & Confirmation System

KaamConnect introduces a structured booking workflow:

1. Customer selects a service provider.
2. Customer submits a booking request.
3. Provider reviews the request.
4. Provider submits a service quotation.
5. Customer reviews and approves or rejects the quotation.
6. After quotation approval, a Rs. 200 Booking Confirmation Fee becomes available.
7. Customer selects a payment method and submits a demonstration payment record.

**Booking Confirmation Fee: Rs. 200**

The Rs. 200 fee is designed to be adjusted against the final service bill. It is not intended as an additional service charge.

Example:

- Final service quotation: Rs. 3,000
- Booking Confirmation Fee: Rs. 200
- Remaining service amount: Rs. 2,800

Available demonstration payment methods:
- JazzCash
- Easypaisa
- Bank Transfer
- Cash

**Important:** Payment methods are demonstration options only. The application records payment submissions locally; it does not process real financial transactions or connect to actual payment gateways.

---

## 3. Service Categories

The platform demonstrates local services such as:

- Electrician
- Plumber
- AC Repair
- Carpenter
- Painter
- Home Cleaning
- Beauty Services
- Computer Repair
- Home Tutor
- Tailoring

## 4. Supported Faisalabad Localities

The provider directory includes locality filtering for:

- D Ground
- Madina Town
- Peoples Colony
- Susan Road
- Jinnah Colony
- Samanabad
- Gulberg

---

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Styling and responsive layouts |
| Vanilla JavaScript | Dynamic functionality and application logic |
| DHTML Concepts | Dynamic webpage updates using HTML, CSS, and JavaScript |
| LocalStorage | Browser-based persistence for demonstration records |
| SessionStorage | Temporary demonstration login session handling |
| Visual Studio Code | Development environment |
| Live Server | Local website preview and testing |
| GitHub | Source code hosting and version control |
| GitHub Pages | Static website deployment |

No frontend framework or backend programming framework is used in this version.

Python is not included in the current implementation.

---

## 6. Data Storage & Database Information

KaamConnect uses the browser's **LocalStorage** to demonstrate client-side data persistence.

It does not use:
- MySQL
- MongoDB
- Firebase
- Supabase
- A server-side SQL database
- A backend API

The JavaScript data layer manages demonstration records through browser storage.

### LocalStorage Keys

| Storage Key | Purpose |
|---|---|
| `kc_providers` | Provider profiles and registration records |
| `kc_customers` | Customer registration records |
| `kc_bookings` | Customer booking requests and quotations |
| `kc_reviews` | Review records |
| `kc_contacts` | Contact inquiry records |
| `kc_payments` | Booking confirmation payment records |

### Important Data Limitations

- Data is stored only in the browser and device where the website is being used.
- Records are not automatically synchronized between different users or devices.
- Clearing browser storage removes saved demonstration records.
- LocalStorage is not a centralized database.
- The current project is intended for academic demonstration, not production deployment.

---

## 7. Project Folder Structure

The project is organized into HTML, CSS, JavaScript, and asset files.

```text
KaamConnect/
│
├── index.html
├── services.html
├── providers.html
├── provider-details.html
├── booking.html
├── register.html
├── customer-register.html
├── login.html
├── admin.html
├── provider-dashboard.html
├── my-bookings.html
├── about.html
├── contact.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── database.js
│   ├── providers.js
│   ├── forms.js
│   └── main.js
│
├── assets/
│   └── images/
│
└── documentation/
```

*Note: This is the expected project structure based on the developed project. Verify the final folder contents before submission.*

---

## 8. JavaScript Modules

### database.js
Handles the browser-based data layer, including:
- Provider records.
- Customer records.
- Booking records.
- Quotation updates and responses.
- Confirmation payment records.
- Reviews and contact inquiries.

### providers.js
Handles:
- Provider card generation.
- Provider directory rendering.
- Service search.
- Locality filtering.
- Provider visibility based on approval status.

### forms.js
Handles:
- Provider registration.
- Customer registration.
- Login demonstration workflow.
- Booking form submissions.
- Contact form submissions.
- Review submissions.
- Client-side validation.

### main.js
Handles shared website functionality, including:
- Navigation rendering.
- Footer rendering.
- Common interface behavior.
- Page initialization.

---

## 9. Running the Project Locally

### Requirements
- Visual Studio Code.
- A modern web browser.
- Live Server extension.

### Steps

1. Download or extract the KaamConnect project folder.
2. Open Visual Studio Code.
3. Select **File → Open Folder**.
4. Open the extracted `KaamConnect` folder.
5. Install the Live Server extension if it is not already installed.
6. Open `index.html`.
7. Right-click inside the editor.
8. Select **Open with Live Server**.

The website should open at a local address similar to:

`http://127.0.0.1:5500/KaamConnect/index.html`

The exact port or folder path may vary depending on the local setup.

---

## 10. GitHub Pages Deployment

KaamConnect is a static frontend project and can be hosted using GitHub Pages.

### Deployment Steps

1. Create a GitHub repository.
2. Upload the project files while keeping `index.html` in the repository root.
3. Open the repository's **Settings**.
4. Select **Pages**.
5. Choose deployment from a branch.
6. Select the `main` branch and `/root` folder.
7. Save the settings.
8. Wait for GitHub Pages to publish the website.

GitHub Pages hosts the static frontend. It does not provide shared database storage for this project.

Each visitor's browser maintains its own LocalStorage records.

---

## 11. Security & Demonstration Limitations

This version is an academic frontend demonstration.

- Login and registration workflows are demonstration-level.
- Passwords are not protected by production-grade server-side authentication.
- LocalStorage is not suitable for storing sensitive account credentials.
- Payment options do not execute actual transactions.
- There is no centralized server-side database.
- No real-time messaging or cross-device synchronization is provided.

A production version would require a secure backend, centralized database, password hashing, server-side authorization, and verified payment gateway integration.

---

## 12. Sample Data Notice

Provider names, contact details, ratings, reviews, and testimonials included in the project are fictional demonstration data.

They do not represent verified real service providers or actual customer transactions.

Use fictional information for classroom testing.

---

## 13. Future Enhancements

Possible future improvements include:

- Backend and centralized database integration.
- Secure authentication and authorization.
- Real JazzCash and Easypaisa payment gateway integration.
- Real-time customer-provider messaging.
- Booking notifications.
- Provider availability management.
- Booking cancellation and refund management.
- Advanced admin analytics.
- Verified reviews and ratings.
- Location and map integration.
- Mobile application development.

These are proposed enhancements and are not claimed as implemented features.

---

## 14. Academic Project Information

**Project:** KaamConnect — Faisalabad Local Services Marketplace

**Submitted To:** Mam Ramish

**Team Size:** 7 Members

**Team Leader:** Hamna Shahid

**Team Members:**
1. Hamna Shahid
2. Hajra Siddique
3. Gulab Zahra
4. Afifa Sufian
5. Maira Waseem
6. Ayesha Siddique
7. Meerab Ahmad

---

## 15. Project Purpose

KaamConnect demonstrates how frontend web technologies can be used to design and develop a local service marketplace concept.

The project brings together service discovery, provider registration, administrative approval, booking requests, quotations, and a structured booking confirmation process in a single web application.

**KaamConnect — Your City. Your Trusted Experts.**