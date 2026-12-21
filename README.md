# Little Lemon table booking
React app: home page, reservation form with validation, confirmation page.

## Run (Node 18+)
    npm install
    npm start      # http://localhost:3000
    npm test
    npm run build

## Structure
- `src/components/`: Layout, Home, Main (routes and state), BookingForm
- `src/booking.js`: validation and time reducer
- `src/api.js`: local mock API
- `src/app.test.jsx`: unit tests

## Known limits
Mock API (no saved bookings), placeholder art and contacts, no Order or Login pages yet.
Set `og:image` to a full URL of a PNG/JPG when deployed.
