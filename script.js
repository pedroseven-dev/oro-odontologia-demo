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
