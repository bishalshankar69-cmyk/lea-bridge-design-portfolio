'use strict';

// Shared page data
const BOOKING_HISTORY_KEY = 'leaBridgeBookingHistory';

const EVENTS = [
  {
    id: 'walk',
    title: 'Saturday walking group',
    date: '2026-12-12',
    time: '10am to 11.30am',
    place: 'Lea Bridge Park cafe',
    image: 'images/activity-walking.jpg',
    imageWidth: 1200,
    imageHeight: 796
  },
  {
    id: 'yoga',
    title: 'Chair yoga for beginners',
    date: '2026-12-09',
    time: '11am to 11.45am',
    place: 'Lea Bridge Library, first floor',
    image: 'images/service-health.jpg',
    imageWidth: 1200,
    imageHeight: 800
  },
  {
    id: 'digital',
    title: 'Digital drop-in: phones and tablets',
    date: '2026-12-10',
    time: '2pm to 4pm',
    place: 'Lea Bridge Library, first floor',
    image: 'images/service-digital.jpg',
    imageWidth: 1200,
    imageHeight: 800
  }
];

// Small helpers
function $(selector) {
  return document.querySelector(selector);
}

function escapeHtml(value) {
  const text = String(value);

  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(isoDate) {
  return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function getTodayIso() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return year + '-' + month + '-' + day;
}

function getUpcomingEvents() {
  const today = getTodayIso();

  return EVENTS
    .filter((event) => event.date >= today)
    .sort((first, second) => first.date.localeCompare(second.date));
}

// Activities page
function renderActivityCards() {
  const list = $('#event-list');
  if (!list) return;

  const upcomingEvents = getUpcomingEvents();
  if (upcomingEvents.length === 0) {
    list.innerHTML = '<li class="notice">There are no upcoming activities listed right now. Please check back later.</li>';
    return;
  }

  const cards = upcomingEvents.map((event) => {
    return [
      '<li class="activity-card">',
      '  <article class="photo-tile">',
      '    <div class="photo-tile-visual">',
      '      <img src="' + escapeHtml(event.image) + '" alt="" width="' + event.imageWidth + '" height="' + event.imageHeight + '" loading="lazy">',
      '      <h2 class="photo-tile-label">' + escapeHtml(event.title) + '</h2>',
      '    </div>',
      '    <div class="activity-details">',
      '      <p><strong>Date:</strong> ' + escapeHtml(formatDate(event.date)) + '</p>',
      '      <p><strong>Time:</strong> ' + escapeHtml(event.time) + '</p>',
      '      <p><strong>Place:</strong> ' + escapeHtml(event.place) + '</p>',
      '      <a class="button" href="confirmation.html?activity=' + encodeURIComponent(event.id) + '">Request a place</a>',
      '    </div>',
      '  </article>',
      '</li>'
    ].join('');
  });

  list.innerHTML = cards.join('');
}

// Navigation
function markCurrentPage() {
  const pageName = document.body.dataset.page;

  document.querySelectorAll('.nav a').forEach((link) => {
    if (link.dataset.nav === pageName) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

function initNavigation() {
  const toggle = $('.nav-toggle');
  if (!toggle) return;

  const nav = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!nav) return;

  function setMenuOpen(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    nav.classList.toggle('is-open', isOpen);
  }

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  nav.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

// Booking history
function isValidHistoryEntry(entry) {
  if (entry === null || typeof entry !== 'object') return false;

  return typeof entry.reference === 'string'
    && typeof entry.title === 'string'
    && typeof entry.date === 'string'
    && typeof entry.time === 'string'
    && typeof entry.place === 'string'
    && typeof entry.requestedAt === 'string'
    && !Number.isNaN(Date.parse(entry.requestedAt));
}

function readBookingHistory() {
  let savedText;

  try {
    savedText = localStorage.getItem(BOOKING_HISTORY_KEY);
  } catch {
    throw new Error('Booking history is unavailable in this browser.');
  }

  if (!savedText) return [];

  let history;
  try {
    history = JSON.parse(savedText);
  } catch {
    throw new Error('Saved booking history could not be read.');
  }

  if (!Array.isArray(history) || !history.every(isValidHistoryEntry)) {
    throw new Error('Saved booking history has an invalid format.');
  }

  return history;
}

function saveBooking(event, reference) {
  const history = readBookingHistory();
  history.unshift({
    reference,
    title: event.title,
    date: event.date,
    time: event.time,
    place: event.place,
    requestedAt: new Date().toISOString()
  });

  try {
    localStorage.setItem(BOOKING_HISTORY_KEY, JSON.stringify(history));
  } catch {
    throw new Error('Could not save booking history in this browser. Check that browser storage is enabled and try again.');
  }
}

function renderBookingHistory() {
  const container = $('#booking-history');
  if (!container) return;

  try {
    const history = readBookingHistory();

    if (history.length === 0) {
      container.innerHTML = '<p class="notice">No booking requests have been saved in this browser yet.</p>';
      return;
    }

    const items = history.map((entry) => {
      return [
        '<li class="card">',
        '  <span class="tag">Booking request</span>',
        '  <h3>' + escapeHtml(entry.title) + '</h3>',
        '  <p><strong>Reference:</strong> ' + escapeHtml(entry.reference) + '</p>',
        '  <dl class="details">',
        '    <dt>Activity date</dt><dd>' + escapeHtml(formatDate(entry.date)) + '</dd>',
        '    <dt>Time</dt><dd>' + escapeHtml(entry.time) + '</dd>',
        '    <dt>Location</dt><dd>' + escapeHtml(entry.place) + '</dd>',
        '    <dt>Requested</dt><dd>' + escapeHtml(new Date(entry.requestedAt).toLocaleString('en-GB')) + '</dd>',
        '  </dl>',
        '</li>'
      ].join('');
    });

    container.innerHTML = '<ul class="card-grid booking-history-list">' + items.join('') + '</ul>';
  } catch (error) {
    container.innerHTML = '<p class="error" role="alert">' + escapeHtml(error.message) + '</p>';
  }
}

// Booking form
function validateBooking(form) {
  const name = form.elements.namedItem('name');
  const email = form.elements.namedItem('email');
  const date = form.elements.namedItem('booking-date');
  const choice = form.elements.namedItem('event-choice');
  const selectedEvent = EVENTS.find((event) => event.id === choice.value);
  const errors = [];

  if (!choice.value) {
    errors.push({ field: choice, id: 'event-choice', message: 'Choose an activity' });
  }

  if (name.value.trim().length < 2) {
    errors.push({ field: name, id: 'name', message: 'Enter your full name' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
    errors.push({ field: email, id: 'email', message: 'Enter an email address in the format name@example.com' });
  }

  if (!date.value || !selectedEvent || date.value !== selectedEvent.date) {
    errors.push({ field: date, id: 'booking-date', message: 'Use the date for the selected activity' });
  }

  return errors;
}

function initBooking() {
  const form = $('#booking-form');
  if (!form) return;

  const area = $('#booking-area');
  const confirmation = $('#confirmation');
  const choice = $('#event-choice');
  const date = $('#booking-date');
  const storageError = $('#booking-storage-error');
  const upcomingEvents = getUpcomingEvents();

  if (upcomingEvents.length === 0) {
    area.innerHTML = [
      '<p class="notice">There are no upcoming activities available to book right now. Please check the activities list again later.</p>',
      '<p><a href="events.html">View activities</a></p>'
    ].join('');
    return;
  }

  choice.innerHTML = upcomingEvents.map((event) => {
    return [
      '<option value="' + escapeHtml(event.id) + '">',
      escapeHtml(event.title + ' — ' + formatDate(event.date)),
      '</option>'
    ].join('');
  }).join('');

  const requestedEventId = new URLSearchParams(window.location.search).get('activity');
  const requestedEvent = upcomingEvents.find((item) => item.id === requestedEventId);
  choice.value = requestedEvent ? requestedEvent.id : upcomingEvents[0].id;

  function setSelectedDate() {
    const selectedEvent = upcomingEvents.find((event) => event.id === choice.value);
    date.value = selectedEvent.date;
    date.min = selectedEvent.date;
    date.max = selectedEvent.date;
  }

  choice.addEventListener('change', setSelectedDate);
  setSelectedDate();

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = validateBooking(form);
    if (errors.length > 0) {
      showErrors(form, errors);
      return;
    }

    const selectedEvent = upcomingEvents.find((item) => item.id === choice.value);
    const reference = 'LB-' + selectedEvent.id.slice(0, 4).toUpperCase() + '-' + selectedEvent.date.replace(/-/g, '');

    storageError.textContent = '';

    try {
      saveBooking(selectedEvent, reference);
    } catch (error) {
      storageError.textContent = error.message;
      return;
    }

    renderBookingHistory();
    area.hidden = true;
    confirmation.hidden = false;
    confirmation.innerHTML = [
      '<h2>Booking request received</h2>',
      '<p class="ref">Reference ' + escapeHtml(reference) + '</p>',
      '<p><strong>' + escapeHtml(selectedEvent.title) + '</strong></p>',
      '<dl class="details">',
      '  <dt>When</dt><dd>' + escapeHtml(formatDate(selectedEvent.date)) + ', ' + escapeHtml(selectedEvent.time) + '</dd>',
      '  <dt>Where</dt><dd>' + escapeHtml(selectedEvent.place) + '</dd>',
      '</dl>',
      '<p>This demonstration saves activity details in this browser only. No email was sent.</p>',
      '<p><a class="button button-light" href="#booking-history-section">View booking history</a></p>',
      '<p><a class="link-arrow" href="events.html">Back to activities</a></p>'
    ].join('');
    confirmation.focus();
  });
}

// Contact form
function validateContact(form) {
  const name = form.elements.namedItem('cname');
  const email = form.elements.namedItem('cemail');
  const message = form.elements.namedItem('message');
  const errors = [];

  if (name.value.trim().length < 2) {
    errors.push({ field: name, id: 'cname', message: 'Enter your full name' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
    errors.push({ field: email, id: 'cemail', message: 'Enter an email address in the format name@example.com' });
  }

  if (message.value.trim().length < 10) {
    errors.push({ field: message, id: 'message', message: 'Tell us in a few words how we can help' });
  }

  return errors;
}

function initContact() {
  const form = $('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = validateContact(form);
    if (errors.length > 0) {
      showErrors(form, errors);
      return;
    }

    form.hidden = true;
    const confirmation = $('#contact-confirmation');
    confirmation.hidden = false;
    confirmation.focus();
  });
}

// Show form errors
function showErrors(form, errors) {
  form.querySelectorAll('[aria-invalid="true"]').forEach((field) => {
    field.removeAttribute('aria-invalid');
  });

  form.querySelectorAll('.error').forEach((paragraph) => {
    paragraph.textContent = '';
  });

  errors.forEach((error) => {
    error.field.setAttribute('aria-invalid', 'true');
    const message = document.getElementById(error.id + '-error');
    if (message) message.textContent = error.message;
  });

  errors[0].field.focus();
}

// Start the page JavaScript
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  markCurrentPage();
  renderActivityCards();
  renderBookingHistory();
  initBooking();
  initContact();
});
