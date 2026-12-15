document.addEventListener('click', (event) => {
  const menuButton = event.target.closest('[data-menu-toggle]');
  if (menuButton) {
    const menu = document.querySelector(menuButton.getAttribute('aria-controls'));
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    menu?.classList.toggle('is-open', !isOpen);
  }

  const dismissButton = event.target.closest('[data-dismiss-announcement]');
  if (dismissButton) {
    dismissButton.closest('.announcement-bar')?.remove();
  }

  const quantityButton = event.target.closest('[data-quantity-change]');
  if (quantityButton) {
    const input = quantityButton.parentElement.querySelector('input');
    const currentValue = Number.parseInt(input.value, 10) || 1;
    const minValue = Number.parseInt(input.min, 10) || 1;
    const maxValue = input.max ? Number.parseInt(input.max, 10) : Number.MAX_SAFE_INTEGER;
    input.value = String(Math.min(maxValue, Math.max(minValue, currentValue + Number(quantityButton.dataset.quantityChange))));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
});

document.addEventListener('change', (event) => {
  if (!event.target.matches('[data-product-variant]')) return;

  const form = event.target.closest('form');
  const option = event.target.selectedOptions[0];
  const price = form.querySelector('[data-product-price]');
  const addButton = form.querySelector('[data-add-to-cart]');
  const comparePrice = form.querySelector('[data-product-compare-price]');

  form.querySelector('[name="id"]').value = option.value;
  price.textContent = option.dataset.price;
  if (comparePrice) {
    comparePrice.textContent = option.dataset.comparePrice || '';
    comparePrice.hidden = !option.dataset.comparePrice;
  }
  addButton.disabled = option.dataset.available !== 'true';
  addButton.textContent = option.dataset.available === 'true' ? addButton.dataset.addLabel : addButton.dataset.soldLabel;
});

document.addEventListener('change', (event) => {
  if (!event.target.matches('[data-sort-by]')) return;

  const url = new URL(window.location.href);
  url.searchParams.set('sort_by', event.target.value);
  window.location.assign(url.toString());
});
