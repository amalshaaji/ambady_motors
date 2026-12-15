// Add the verified workshop number in international format (digits only).
const WORKSHOP_PHONE = '919249344804';
document.querySelector('#year').textContent = new Date().getFullYear();
const bookingForm = document.querySelector('#booking-form');
const modelInput = document.querySelector('#model');
const serviceSelect = document.querySelector('#service');
const bookingMessage = document.querySelector('#booking-message');
const servicePills = document.querySelector('#service-pills');
const phoneConfigured = /^[1-9]\d{7,14}$/.test(WORKSHOP_PHONE);

function buildMessage() {
 const data = new FormData(bookingForm);
 const complaints = String(data.get('complaints') || '').trim();
 return `Hello Ambady Motors! I'd like to enquire about a service.\n\nBike category: ${data.get('category')}\nBike model: ${String(data.get('model')).trim() || '(please enter your model)'}\nService: ${data.get('service')}${complaints ? `\nOther complaints: ${complaints}` : ''}\n\nPlease confirm availability, an estimate and a suitable time to visit.`;
}
function updatePreview() {
 document.querySelector('#message-preview').textContent = buildMessage();
 for (const button of servicePills.children) {
  button.setAttribute('aria-pressed', String(button.dataset.value === serviceSelect.value));
 }
}
for (const option of serviceSelect.options) {
 const button = document.createElement('button');
 button.type = 'button';
 button.textContent = option.textContent;
 button.dataset.value = option.value;
 button.addEventListener('click', () => {
  serviceSelect.value = option.value;
  updatePreview();
 });
 servicePills.append(button);
}
servicePills.hidden = false;
serviceSelect.hidden = true;
document.querySelector('label[for="service"]').removeAttribute('for');
bookingForm.addEventListener('input', () => {
 modelInput.setCustomValidity('');
 updatePreview();
});
bookingForm.addEventListener('change', updatePreview);
updatePreview();
if (phoneConfigured) {
 document.querySelector('#call-link').href = `tel:+${WORKSHOP_PHONE}`;
} else {
 document.querySelector('#call-link').textContent = 'Find workshop ↗';
 bookingMessage.textContent = 'WhatsApp booking will be available once the workshop’s verified contact number is added. You can prepare your request below.';
 bookingForm.querySelector('[type="submit"]').textContent = 'Prepare booking request ↗';
}
bookingForm.addEventListener('submit', event => {
 event.preventDefault();
 modelInput.setCustomValidity(modelInput.value.trim() ? '' : 'Enter your bike make and model.');
 if (!bookingForm.reportValidity()) return;
 if (!phoneConfigured) {
  bookingMessage.textContent = 'Your request is ready to preview above. Sending requires the workshop’s verified WhatsApp number. Use the workshop directions to plan a visit.';
  bookingForm.querySelector('details').open = true;
  return;
 }
 const url = `https://wa.me/${WORKSHOP_PHONE}?text=${encodeURIComponent(buildMessage())}`;
 window.open(url, '_blank', 'noopener,noreferrer');
 bookingMessage.replaceChildren();
 const fallback = document.createElement('a');
 fallback.href = url;
 fallback.target = '_blank';
 fallback.rel = 'noopener noreferrer';
 fallback.textContent = 'WhatsApp didn’t open? Open your booking message here ↗';
 bookingMessage.append(fallback);
});

// Keep the compact navigation usable with touch, keyboard and desktop resizing.
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
function setMenuOpen(open) {
 navigation.classList.toggle('is-open', open);
 menuToggle.setAttribute('aria-expanded', String(open));
 menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuToggle.addEventListener('click', () => setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
 if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
 if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
  setMenuOpen(false);
  menuToggle.focus();
 }
});
document.addEventListener('click', event => {
 if (!event.target.closest('header')) setMenuOpen(false);
});
window.matchMedia('(min-width: 1001px)').addEventListener('change', () => setMenuOpen(false));

import { updateWorkshopStatus } from './hours.js';
updateWorkshopStatus();
setInterval(updateWorkshopStatus, 30000);
document.addEventListener('visibilitychange', () => {
 if (!document.hidden) updateWorkshopStatus();
});

// Service links remain normal booking anchors without JavaScript.
document.querySelectorAll('[data-service]:not(button)').forEach(card => {
 card.addEventListener('click', () => {
  serviceSelect.value = card.dataset.service;
  updatePreview();
  modelInput.focus({ preventScroll: true });
 });
});
