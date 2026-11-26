const booking = document.querySelector('#booking');
const menu = document.querySelector('#menu');
const menuTrigger = document.querySelector('[data-open-menu]');
const notice = document.querySelector('#notice');
const noticeStatus = document.querySelector('#notice-status');
const noticeClose = document.querySelector('#dismiss-notice');

let noticeTrigger;
let bookingTrigger;

function showNotice(trigger) {
  noticeTrigger = trigger;
  if (menu.open) {
    menu.close();
    noticeTrigger = menuTrigger;
  }
  notice.inert = false;
  notice.setAttribute('data-visible', '');
  noticeStatus.textContent = 'Блок в разработке. Доступна кнопка «Записаться».';
}

function hideNotice() {
  notice.removeAttribute('data-visible');
  notice.inert = true;
  noticeStatus.textContent = '';
}

for (const trigger of document.querySelectorAll('[data-pending]')) {
  trigger.addEventListener('click', () => showNotice(trigger));
}

noticeClose.addEventListener('click', () => {
  hideNotice();
  noticeTrigger?.focus();
});

for (const trigger of document.querySelectorAll('[data-booking]')) {
  trigger.addEventListener('click', () => {
    bookingTrigger = notice.contains(trigger) ? noticeTrigger : trigger;
    if (menu.open) {
      bookingTrigger = menuTrigger;
      menu.close();
    }
    hideNotice();
    booking.showModal();
  });
}

booking.addEventListener('close', () => {
  if (booking.open) return;
  const fallback = document.querySelector('.hero__actions [data-booking]');
  const target = bookingTrigger?.getClientRects().length ? bookingTrigger : fallback;
  target.focus({ preventScroll: true });
});

menuTrigger.addEventListener('click', () => {
  hideNotice();
  menu.showModal();
});

const mobile = window.matchMedia('(max-width: 767px)');
mobile.addEventListener('change', ({ matches }) => {
  if (!matches && menu.open) {
    menu.close();
    document.querySelector('.header__nav button').focus();
  }
});

for (const panel of [booking, menu]) {
  panel.querySelector('[data-close]').addEventListener('click', () => panel.close());

  let pointerStartedOutside = false;
  panel.addEventListener('pointerdown', (event) => {
    pointerStartedOutside = event.target === panel && outsidePanel(event, panel);
  });
  panel.addEventListener('click', (event) => {
    if (pointerStartedOutside && event.target === panel && outsidePanel(event, panel)) {
      panel.close();
    }
    pointerStartedOutside = false;
  });
}

function outsidePanel(event, panel) {
  const box = panel.getBoundingClientRect();
  return event.clientX < box.left || event.clientX > box.right
    || event.clientY < box.top || event.clientY > box.bottom;
}
