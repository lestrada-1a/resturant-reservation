/**
 * booking.js – client-side validation and submission handling
 * for the restaurant table reservation booking form.
 */

(function () {
  'use strict';

  const form = document.getElementById('booking-form');
  const successMessage = document.getElementById('success-message');
  const successDetails = document.getElementById('success-details');

  if (!form) return;

  // Set the minimum selectable date to today
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
  }

  /* ── Validation helpers ─────────────────────────────────────────────────── */

  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}-error`);
    if (field) field.classList.add('is-invalid');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}-error`);
    if (field) field.classList.remove('is-invalid');
    if (errorEl) errorEl.textContent = '';
  }

  function validateForm() {
    let isValid = true;

    // Number of guests
    const guests = document.getElementById('guests');
    if (!guests.value) {
      showError('guests', 'Please select the number of guests.');
      isValid = false;
    } else {
      clearError('guests');
    }

    // Date
    const date = document.getElementById('date');
    if (!date.value) {
      showError('date', 'Please select a date.');
      isValid = false;
    } else {
      const selected = new Date(date.value + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        showError('date', 'Please select today or a future date.');
        isValid = false;
      } else {
        clearError('date');
      }
    }

    // Time
    const time = document.getElementById('time');
    if (!time.value) {
      showError('time', 'Please select a time.');
      isValid = false;
    } else {
      clearError('time');
    }

    // Duration
    const duration = document.getElementById('duration');
    if (!duration.value) {
      showError('duration', 'Please select a duration.');
      isValid = false;
    } else {
      clearError('duration');
    }

    // Full name
    const name = document.getElementById('name');
    if (!name.value.trim()) {
      showError('name', 'Please enter your full name.');
      isValid = false;
    } else {
      clearError('name');
    }

    // Email
    const email = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      showError('email', 'Please enter your email address.');
      isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      showError('email', 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearError('email');
    }

    return isValid;
  }

  /* ── Live validation on blur ────────────────────────────────────────────── */

  ['guests', 'date', 'time', 'duration', 'name', 'email'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', function () { validateForm(); });
      el.addEventListener('blur', function () { validateForm(); });
    }
  });

  /* ── Format helpers ─────────────────────────────────────────────────────── */

  function formatDate(dateString) {
    const [year, month, day] = dateString.split('-');
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHour = hours % 12 || 12;
    return `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`;
  }

  function formatDuration(minutes) {
    const mins = parseInt(minutes, 10);
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (m === 0) return `${h} hour${h !== 1 ? 's' : ''}`;
    return `${h} hour${h !== 1 ? 's' : ''} ${m} minutes`;
  }

  /* ── Form submission ────────────────────────────────────────────────────── */

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!validateForm()) {
      // Focus the first invalid field
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const guests = document.getElementById('guests').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const duration = document.getElementById('duration').value;
    const name = document.getElementById('name').value.trim();

    // Build confirmation message
    const guestLabel = guests === '1' ? '1 guest' : `${guests} guests`;
    successDetails.textContent =
      `Thank you, ${name}! Your table for ${guestLabel} has been reserved on ` +
      `${formatDate(date)} at ${formatTime(time)} for ${formatDuration(duration)}.`;

    // Hide form and show success
    form.hidden = true;
    successMessage.hidden = false;
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
