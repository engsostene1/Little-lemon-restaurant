import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { test, expect, afterEach, vi } from 'vitest';
import BookingForm from './components/BookingForm';
import { initializeTimes, updateTimes, validate, today } from './booking';

const TIMES = ['18:00'];

const validBooking = {
  date: today(),
  time: '18:00',
  guests: '2',
  occasion: 'Birthday',
};

// Renders the form and returns the fake submit function.
const renderForm = () => {
  const submitForm = vi.fn();
  render(
    <BookingForm times={TIMES} dispatch={vi.fn()} submitForm={submitForm} />
  );
  return submitForm;
};

// Selects a value in the field with the given label.
const changeField = (label, value) => {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
};

afterEach(cleanup);

test('renders the heading', () => {
  renderForm();

  expect(screen.getByText('Book now')).toBeTruthy();
});

test('initializes and updates the available times', () => {
  expect(initializeTimes().length).toBeGreaterThan(0);
  expect(updateTimes([], { date: '2030-01-02' }).length).toBeGreaterThan(0);
  expect(updateTimes([], { date: '' })).toEqual([]);
});

test('applies HTML5 validation attributes', () => {
  renderForm();

  const guests = screen.getByLabelText('Number of guests');
  expect(guests.type).toBe('number');
  expect(guests.min).toBe('1');
  expect(guests.max).toBe('10');
  expect(guests.required).toBe(true);

  expect(screen.getByLabelText('Choose date').min).toBe(today());

  ['Choose date', 'Choose time', 'Occasion'].forEach((label) => {
    expect(screen.getByLabelText(label).required).toBe(true);
  });
});

test('accepts valid data and rejects invalid data', () => {
  expect(validate(validBooking, TIMES)).toEqual({});

  const errors = validate(
    { date: '2000-01-01', time: '', guests: '11', occasion: '' },
    TIMES
  );
  expect(Object.keys(errors)).toEqual(['date', 'time', 'guests', 'occasion']);

  ['0', '1.5'].forEach((guests) => {
    expect(validate({ ...validBooking, guests }, TIMES).guests).toBeTruthy();
  });
});

test('submits only when the form is valid', () => {
  const submitForm = renderForm();
  const button = screen.getByRole('button');
  expect(button.disabled).toBe(true);

  changeField('Choose time', '18:00');
  changeField('Occasion', 'Birthday');
  fireEvent.click(button);

  expect(submitForm).toHaveBeenCalledOnce();
});