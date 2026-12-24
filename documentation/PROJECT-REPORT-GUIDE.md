# KaamConnect — Project Documentation Starter

## Project title
KaamConnect: Faisalabad Local Services Marketplace

## Abstract
KaamConnect is a frontend web application concept designed to help customers in Faisalabad discover local service professionals. It organizes service categories and sample provider profiles and demonstrates user-facing workflows such as provider registration, service search, locality filtering, booking requests and contact inquiries.

## Problem statement
Customers may need to search across different sources to find local service providers. KaamConnect proposes a single, easy-to-navigate interface where service categories and provider information can be explored by locality.

## Objectives
1. Present local service categories in one interface.
2. Allow visitors to search and filter sample providers.
3. Display provider profile details.
4. Demonstrate provider registration and booking forms.
5. Demonstrate browser-side data persistence using LocalStorage.
6. Provide a responsive interface for desktop and mobile screens.

## Scope and limitations
This version is frontend-only. It does not include a server, Python backend, SQL database, real user authentication, online payments, live provider verification, email/SMS notifications or shared multi-user data. Form submissions are saved in the current browser's LocalStorage for demonstration.

## Technologies
- HTML5: page structure and semantic content.
- CSS3: visual design, layout and responsive behavior.
- Vanilla JavaScript: event handling, filtering, validation and dynamic rendering.
- DHTML: dynamic webpage behavior achieved by combining HTML, CSS and JavaScript.
- LocalStorage: browser-based key/value storage for demonstration records.
- Visual Studio Code and Live Server: local development and testing.
- GitHub / GitHub Pages: source-code hosting and static-site publishing.

## Main modules
1. Home
2. Services
3. Provider directory
4. Provider details
5. Provider registration
6. Booking request
7. About
8. Contact

## Data model (conceptual client-side collections)
- Providers: id, name, contact person, category, locality, experience, phone, description, image, verification flag, rating and review count.
- Bookings: id, customer name, phone, service, provider ID, locality, requested date, work details, status and creation date.
- Reviews: id, provider ID, customer name, rating, comment and creation date (review form can be added in a later enhancement).
- Contacts: id, name, email, subject, message and creation date.

These are JavaScript objects stored as JSON strings in LocalStorage, not SQL tables.

## CRUD mapping
- Create: add a provider, booking or contact inquiry.
- Read: retrieve provider records and render them in the directory.
- Update: can be added as a future admin feature.
- Delete: can be added as a future admin feature.
The current starter demonstrates Create and Read for the main workflows. Do not claim full CRUD until Update and Delete are implemented and tested.

## Testing checklist
- [ ] Homepage loads in Live Server.
- [ ] All navigation links open the correct page.
- [ ] Service category buttons open filtered provider directory.
- [ ] Provider search returns matching results.
- [ ] Locality filter works.
- [ ] Provider profile opens from a provider card.
- [ ] Provider registration validates required fields.
- [ ] Newly registered provider appears in directory.
- [ ] Booking form validates and saves a record.
- [ ] Contact form validates and saves a record.
- [ ] Data remains after page refresh in the same browser.
- [ ] Mobile navigation opens and closes.
- [ ] Pages display without horizontal overflow.
- [ ] Browser console has no errors.

## Viva topics to prepare
- Difference between frontend and backend.
- HTML, CSS and JavaScript roles.
- What DHTML means.
- What LocalStorage is and how it differs from an SQL database.
- What JSON is.
- What CRUD means.
- Client-side form validation.
- Responsive web design.
- What localhost and Live Server mean.
- What GitHub and GitHub Pages do.
- Limitations of a frontend-only marketplace.

## Team presentation
Divide the presentation among seven members after confirming each member's contribution:
1. Introduction and problem statement.
2. Objectives, scope and requirements.
3. HTML structure and pages.
4. CSS design and responsiveness.
5. JavaScript and DHTML interactions.
6. LocalStorage, data model and limitations.
7. Testing, GitHub deployment and conclusion.

## Screenshots to add
Capture actual screenshots from the running project for each page and major workflow. Do not use mock screenshots as proof of completed functionality.
