import { useState } from 'react';
import { today, validate } from '../booking';

const OCCASIONS = ['Birthday', 'Engagement', 'Anniversary'];

export default function BookingForm({ times, dispatch, submitForm }) {
  const [form, setForm] = useState({
    date: today(),
    time: '',
    guests: '1',
    occasion: '',
  });
  // Fields the user has visited; errors show only for these.
  const [touched, setTouched] = useState({});

  const errors = validate(form, times);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (event) => {
    const { id, value } = event.target;

    if (id === 'date') {
      // A new date has different times, so clear the old choice.
      setForm({ ...form, date: value, time: '' });
      dispatch({ date: value });
    } else {
      setForm({ ...form, [id]: value });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isValid) submitForm(form);
  };

  // Props shared by every input and select.
  const fieldProps = (id) => ({
    id,
    value: form[id],
    required: true,
    onChange: handleChange,
    onBlur: () => setTouched({ ...touched, [id]: true }),
    'aria-invalid': Boolean(touched[id] && errors[id]),
    'aria-describedby': `${id}-error`,
  });

  const errorMessage = (id) => (
    <span className="error" id={`${id}-error`} aria-live="polite">
      {touched[id] && errors[id]}
    </span>
  );

  return (
    <form onSubmit={handleSubmit}>
      <h1>Book now</h1>

      <label htmlFor="date">Choose date</label>
      <input type="date" min={today()} {...fieldProps('date')} />
      {errorMessage('date')}

      <label htmlFor="time">Choose time</label>
      <select {...fieldProps('time')}>
        <option value="">Select a time</option>
        {times.map((time) => (
          <option key={time}>{time}</option>
        ))}
      </select>
      {errorMessage('time')}

      <label htmlFor="guests">Number of guests</label>
      <input type="number" min="1" max="10" {...fieldProps('guests')} />
      {errorMessage('guests')}

      <label htmlFor="occasion">Occasion</label>
      <select {...fieldProps('occasion')}>
        <option value="">Select occasion</option>
        {OCCASIONS.map((occasion) => (
          <option key={occasion}>{occasion}</option>
        ))}
      </select>
      {errorMessage('occasion')}

      {/* This aria-label value is required by the course brief. */}
      <button className="btn" aria-label="On Click" disabled={!isValid}>
        Make your reservation
      </button>
    </form>
  );
}