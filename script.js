const button = document.querySelector('#copy');
const feedback = document.querySelector('[role="status"]');

if (navigator.clipboard?.writeText) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('address').innerText);
      feedback.textContent = 'Endereço copiado.';
    } catch {
      feedback.textContent = 'Selecione o endereço acima para copiar manualmente.';
    }
  });
}

const bookingForm = document.querySelector('#booking-form');

if (bookingForm) {
  bookingForm.hidden = false;
  const fullName = bookingForm.elements.nome;
  const phone = bookingForm.elements.telefone;

  fullName.addEventListener('input', () => fullName.setCustomValidity(''));
  phone.addEventListener('input', () => phone.setCustomValidity(''));

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = fullName.value.trim();
    const digits = phone.value.replace(/[^0-9]/g, '');
    const localPhone = /^55[0-9]{10,11}$/.test(digits) ? digits.slice(2) : digits;

    fullName.setCustomValidity(name ? '' : 'Informe seu nome completo.');
    phone.setCustomValidity(/^[1-9][0-9]{9,10}$/.test(localPhone) ? '' : 'Informe um WhatsApp com DDD e 10 ou 11 dígitos.');
    if (!bookingForm.reportValidity()) return;

    const lines = [
      'Olá! Gostaria de agendar uma avaliação na Oro Odontologia Integrada.',
      'Nome: ' + name,
      'WhatsApp: +55 ' + localPhone,
      'Procedimento de interesse: ' + bookingForm.elements.procedimento.value,
    ];
    const notes = bookingForm.elements.mensagem.value.trim();
    if (notes) lines.push('Mensagem: ' + notes);

    const destination = new URL('https://wa.me/5562995223433');
    destination.searchParams.set('text', lines.join('\n'));
    window.location.assign(destination.href);
  });
}
