const copyButton = document.querySelector('#copiar');
const copyStatus = document.querySelector('#copia-status');
const address = document.querySelector('address');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    copyStatus.textContent = '';
    try {
      await navigator.clipboard.writeText(address.innerText);
      copyStatus.textContent = 'Endereço copiado.';
    } catch {
      copyStatus.textContent = 'A cópia automática falhou. Você pode selecionar o endereço e copiá-lo.';
    }
  });
}