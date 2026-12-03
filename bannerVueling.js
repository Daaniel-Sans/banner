(() => {
  if (document.getElementById('vueling-newsletter-popup')) {
    return;
  }

  const popup = document.createElement('section');
  popup.id = 'vueling-newsletter-popup';

  const title = document.createElement('h2');
  title.textContent = '¡Vuela más por menos!';

  const description = document.createElement('p');
  description.textContent =
    'Suscríbete a la newsletter y descubre ofertas y novedades.';

  const emailLabel = document.createElement('label');
  emailLabel.htmlFor = 'vueling-newsletter-email';
  emailLabel.textContent = 'Tu correo electrónico';

  const emailInput = document.createElement('input');
  emailInput.id = 'vueling-newsletter-email';
  emailInput.type = 'email';
  emailInput.placeholder = 'nombre@ejemplo.com';
  emailInput.autocomplete = 'email';

  const ctaLink = document.createElement('a');
  ctaLink.href =
    'https://www.vueling.com/es/servicios-vueling/mas-servicios-vueling/newsletter-vuela';
  ctaLink.textContent = 'Descubre la newsletter';

  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.textContent = '×';
  closeButton.setAttribute('aria-label', 'Cerrar banner');
  closeButton.addEventListener('click', () => {
    popup.remove();
  });
 
  popup.append(closeButton, title, description, emailLabel, emailInput, ctaLink);
  document.body.append(popup);
})();

