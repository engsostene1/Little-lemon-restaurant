import { useReducer, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import Home from './Home';
import BookingForm from './BookingForm';
import { Order, Login } from './Pages';
import { initializeTimes, updateTimes } from '../booking';
import { submitAPI } from '../api';

export default function Main() {
  // Times live here so they can be shared with the booking form.
  const [times, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const [failed, setFailed] = useState(false);
  const navigate = useNavigate();

  // Go to the confirmation page on success, or show an error.
  const submitForm = (data) => {
    if (submitAPI(data)) {
      navigate('/confirmed', { state: data });
    } else {
      setFailed(true);
    }
  };

  const bookingPage = (
    <section>
      <BookingForm
        times={times}
        dispatch={dispatch}
        submitForm={submitForm}
      />
      {failed && (
        <p role="alert">We couldn’t save your booking. Please try again.</p>
      )}
    </section>
  );

  const confirmedPage = (
    <section>
      <h1>Booking confirmed</h1>
      <p>We look forward to seeing you.</p>
    </section>
  );

  // Shown for any address that doesn't match a route.
  const notFoundPage = (
    <section>
      <h1>Page not available yet</h1>
      <p>Use the menu to continue.</p>
    </section>
  );

  return (
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={bookingPage} />
        <Route path="/confirmed" element={confirmedPage} />
        <Route path="/order" element={<Order />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={notFoundPage} />
      </Routes>
    </main>
  );
}