# MASTER DEVELOPMENT PROMPT — COIMBATORE BIKE RENTAL DEMO WEBSITE

## 1. Project Overview

Develop a modern, premium, responsive bike rental demo website for a self-drive bike rental business based in Coimbatore, Tamil Nadu.

This is strictly a frontend demonstration project. All vehicle information, prices, availability and demo user information must load from local JSON files.

**No backend, database, real payment gateway, or actual authentication is required.**

The website should demonstrate the complete customer booking journey:

Home → Search → Available Bikes → Bike Details → Book Now → Dummy Login → Booking Confirmation.

## 2. Technology Stack

- React.js with Vite
- JavaScript
- React Router DOM
- Tailwind CSS
- Lucide React icons
- Context API or React state for booking data
- Local JSON files for all demo data
- LocalStorage for maintaining demo login and booking information

Deployment: Vercel.

## 3. Design and Branding

Create a premium motorcycle rental website with a modern automotive-inspired design.

Suggested colour palette:

- Primary background: #101114
- Secondary background: #1B1D22
- Accent: #F5A623
- Primary text: #FFFFFF
- Secondary text: #A7A9AF
- Card background: #22252B
- Success: #27AE60
- Error: #E74C3C

Design requirements:

- Premium and minimal interface.
- Mobile-first responsive design.
- Large motorcycle images.
- Clean typography.
- Modern cards and buttons.
- Smooth transitions and hover effects.
- Sticky navigation.
- Attractive booking search section.
- Consistent spacing and alignment.

Business name, logo, contact details and social links should be configurable.

## 4. Website Pages

### Page 1: Home

Create a premium landing page.

Sections:

1. Navigation bar — Logo, Home, Bikes, About, Contact.
2. Hero section — Headline: "Your Ride. Your Freedom."
3. Location label — Coimbatore, Tamil Nadu.
4. Bike search widget.
5. Popular bikes.
6. Electric vehicle collection.
7. How it works.
8. Why choose us.
9. Customer testimonials using clearly marked demo content.
10. FAQ.
11. Footer with contact information.

### Bike Search Widget

Include:

- Pickup location.
- Pickup date.
- Pickup time.
- Return date.
- Return time.
- Search Bikes button.

Default pickup location: Coimbatore.

Validate that the return date/time is later than the pickup date/time.

When the customer clicks Search Bikes, navigate to the available bikes page and pass the selected search details.

### Page 2: Available Bikes

Display all available motorcycles and electric vehicles.

Add category filters:

- All Bikes
- Petrol Bikes
- Electric Bikes
- Scooters
- Premium Bikes

Each vehicle card should display:

- Vehicle image.
- Brand.
- Model.
- Engine capacity or motor specifications.
- Fuel type.
- Transmission.
- Mileage or range.
- Rental price per hour.
- Rental price per day.
- Weekly price.
- Monthly price.
- Security deposit.
- Availability status.
- Book Now button.

Add filters for:

- Vehicle category.
- Price range.
- Brand.
- Fuel type.
- Availability.

Add sorting:

- Price: Low to High.
- Price: High to Low.
- Popularity.

Only display vehicles marked available for the selected demo booking period. Simulate availability using the JSON availability information.

### Page 3: Bike Details

When the customer clicks a vehicle card, open its detail page.

Display:

- Large image gallery.
- Brand and model.
- Description.
- Vehicle specifications.
- Rental price options.
- Security deposit.
- Fuel or charging information.
- Included features.
- Pickup location.
- Availability.
- Selected pickup and return dates/times.
- Estimated rental price.

Include a prominent Book Now button.

### Page 4: Dummy Login

When the customer clicks Book Now, navigate to the login page.

This is a demo-only login screen.

Design:

- Phone number or email input.
- Password input.
- Login button.
- Continue as Demo User button.
- Create Account link (optional visual demonstration).

Use predefined demo credentials stored in a local JSON file.

Example:
- Email: demo@example.com
- Password: demo123

No real authentication or API calls.

After successful demo login, retain the selected vehicle and booking information and navigate to booking confirmation.

If Continue as Demo User is selected, use a predefined demo customer profile.

### Page 5: Booking Confirmation

Display the selected booking information:

- Booking reference number.
- Customer name.
- Vehicle image.
- Vehicle name.
- Pickup location.
- Pickup date and time.
- Return date and time.
- Rental duration.
- Price breakdown.
- Security deposit.
- Estimated total.
- Booking status: Demo Booking Confirmed.

Include:

- Download Demo Receipt button.
- Back to Home button.
- View Booking Details button.

Generate a demo booking reference number on the frontend.

The booking must be stored in LocalStorage so that the customer can refresh the page and still see the demo booking.

Clearly label this as a demonstration booking, not a real reservation.

## 5. JSON Data Structure

Create a dedicated data folder.

Suggested structure:

```text
src/
├── data/
│   ├── bikes.json
│   ├── users.json
│   ├── locations.json
│   ├── testimonials.json
│   └── faqs.json
```

### bikes.json

Include 10 sample vehicles:

Petrol:
1. Royal Enfield Hunter 350
2. Royal Enfield Classic 350
3. Royal Enfield Himalayan
4. KTM Duke 200
5. Yamaha MT-15
6. TVS Apache RTR 160
7. Honda Activa 6G

Electric:
8. Ather 450X
9. Ola S1 Pro
10. TVS iQube

Each bike object should contain:

- id
- brand
- model
- category
- fuelType
- engineCC
- transmission
- mileage
- range
- image
- gallery
- hourlyPrice
- dailyPrice
- weeklyPrice
- monthlyPrice
- securityDeposit
- availability
- description
- features
- pickupLocation

Use realistic-looking sample pricing, clearly identified as demonstration prices. Do not represent these prices as actual business rates.

Use reliable local image assets or valid image URLs.

### users.json

Create a demo customer profile and demo login credentials.

### locations.json

Include sample Coimbatore pickup locations:

- Gandhipuram
- Peelamedu
- RS Puram
- Coimbatore Railway Station
- Coimbatore Airport

These are demo pickup choices, not confirmed rental branches.

## 6. Rental Price Calculation

Calculate the rental amount dynamically based on:

- Selected vehicle.
- Pickup date and time.
- Return date and time.
- Rental duration.
- Applicable hourly/daily/weekly/monthly pricing.

Show a transparent price breakdown:

- Rental charge.
- Security deposit.
- Estimated total.

Use a clearly documented pricing calculation. Do not silently change prices or invent additional fees.

The demo should update the estimated total whenever the user changes the booking dates or times.

## 7. Availability Simulation

Implement frontend-only availability logic.

Each vehicle should have an availability field in JSON.

Example:

```json
{
  "id": 1,
  "brand": "Royal Enfield",
  "model": "Hunter 350",
  "availability": "available"
}
```

Possible values:

- available
- booked
- maintenance

Only show vehicles marked available.

Optionally simulate unavailable date ranges using additional JSON fields.

Do not claim real-time availability. Clearly treat all availability as demo data.

## 8. Booking State Management

Maintain the following information across navigation:

- Selected vehicle ID.
- Pickup location.
- Pickup date and time.
- Return date and time.
- Rental duration.
- Estimated rental price.
- Security deposit.
- Customer information.
- Booking reference.

Use React Context or a suitable state management approach.

Use LocalStorage to persist:

- Demo login status.
- Current booking selection.
- Demo booking confirmation.

Ensure that refreshing the page does not unnecessarily clear the booking.

## 9. Project Structure

```text
bike-rental-demo/
├── public/
│   ├── images/
│   │   ├── bikes/
│   │   └── banners/
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── BikeCard.jsx
│   │   ├── SearchWidget.jsx
│   │   ├── FilterPanel.jsx
│   │   └── PriceBreakdown.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── BikeListing.jsx
│   │   ├── BikeDetails.jsx
│   │   ├── Login.jsx
│   │   └── BookingConfirmation.jsx
│   ├── context/
│   │   └── BookingContext.jsx
│   ├── data/
│   │   ├── bikes.json
│   │   ├── users.json
│   │   ├── locations.json
│   │   ├── testimonials.json
│   │   └── faqs.json
│   ├── utils/
│   │   ├── priceCalculator.js
│   │   ├── availability.js
│   │   └── dateHelpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## 10. Functional Requirements

Every button and interaction must work.

- Search Bikes navigates to available bikes.
- Filters update the displayed bikes.
- Sorting works.
- Bike cards navigate to details.
- Book Now opens dummy login.
- Demo login validates predefined credentials.
- Continue as Demo User proceeds without entering credentials.
- Booking confirmation displays the correct selected vehicle and dates.
- Price updates dynamically.
- LocalStorage preserves demo booking data.
- Back navigation preserves the selected search details.
- Download Demo Receipt generates a simple receipt PDF or printable receipt.

Do not create buttons that have no functionality.

## 11. Responsive Design

Support:

- Desktop.
- Laptop.
- Tablet.
- Android mobile.
- iPhone.

Mobile requirements:

- Responsive navigation.
- Single-column vehicle cards.
- Easy-to-use date/time controls.
- Full-width booking buttons.
- Readable price breakdown.
- No horizontal overflow.

## 12. SEO and Performance

- SEO-friendly page titles.
- Meta descriptions.
- Open Graph metadata.
- robots.txt.
- sitemap.xml.
- Optimised images.
- Lazy loading.
- Reusable components.
- Clean routing.

## 13. Vercel Deployment

- Configure the project for Vercel.
- Push the source code to GitHub.
- Connect the GitHub repository to Vercel.
- Configure SPA routing fallback if using React Router with Vite.
- Verify direct URL access and page refreshes.
- Ensure JSON files load correctly in production.
- Ensure all image paths work after deployment.

## 14. Final Deliverables

Build a complete, working demo website with:

1. Premium home page.
2. JSON-powered bike listings.
3. Petrol and electric vehicle categories.
4. Date and time-based bike search.
5. Bike details page.
6. Rental price calculator.
7. Dummy login.
8. Demo booking confirmation.
9. Downloadable demo receipt.
10. Responsive design.
11. Vercel-ready deployment.

### Important Development Instructions

- Do not create a backend.
- Do not create a MySQL database.
- Do not create an admin panel.
- Do not integrate a real payment gateway.
- Do not implement real customer authentication.
- Do not collect driving licence or identity documents.
- Do not use hardcoded vehicle listings inside React components; load them from JSON.
- Keep all demo prices, vehicle details and availability in JSON files.
- Do not fabricate real customer reviews or business claims.
- Mark demo login, availability, pricing and booking confirmation as demonstration data.
- Build the entire booking journey end-to-end and test it before deployment.

**The final result should look and feel like a professional bike rental booking platform, while remaining a lightweight frontend-only demonstration project.**