(() => {
  const lookup = document.getElementById('tracking-lookup');
  const fallback = document.getElementById('tracking-fallback');
  const portal = fallback.querySelector('a').href;
  const tablist = lookup.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  function selectTab(selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
  }

  tablist.addEventListener('keydown', event => {
    const current = tabs.indexOf(event.target);
    const directions = {
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      ArrowRight: (current + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (current < 0 || !Object.hasOwn(directions, event.key)) return;
    const next = tabs[directions[event.key]];
    event.preventDefault();
    selectTab(next);
    next.focus();
  });

  const verify = document.getElementById('tracking-verify');
  const emailField = document.getElementById('tracking-email-field');
  const phoneField = document.getElementById('tracking-phone-field');
  const email = document.getElementById('tracking-email');
  const phone = document.getElementById('tracking-phone');
  const country = document.getElementById('tracking-country-code');
  const countryValue = document.getElementById('tracking-country-value');

  function updateCountryCode() {
    countryValue.firstElementChild.textContent = country.selectedOptions[0].dataset.flag;
    countryValue.lastElementChild.textContent = country.value;
  }
  country.addEventListener('change', updateCountryCode);
  updateCountryCode();

  verify.addEventListener('click', () => {
    const usePhone = phone.disabled;
    phoneField.hidden = phone.disabled = !usePhone;
    country.disabled = !usePhone;
    emailField.hidden = email.disabled = usePhone;
    verify.querySelector('span').textContent = usePhone ? 'email' : 'phone number';
    (usePhone ? phone : email).focus();
  });

  document.getElementById('order-tracking-form').addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const contact = email.disabled ? phone : email;
    const result = new URL(portal + '/order-status');
    result.searchParams.set('order-number', fields.get('order-number').trim());
    let contactValue = contact.value.trim();
    if (contact === phone) {
      const digits = contactValue.replace(/\D/g, '');
      contactValue = contactValue.startsWith('+') ? '+' + digits : country.value + digits;
    }
    result.searchParams.set(contact.name, contactValue);
    location.assign(result.href);
  });

  document.getElementById('shipment-tracking-form').addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    location.assign(portal + '/' + encodeURIComponent(fields.get('tracking-number').trim()));
  });

  lookup.hidden = false;
  fallback.hidden = true;
})();
