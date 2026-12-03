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

  popup.append(title, description);
  document.body.append(popup);
})();