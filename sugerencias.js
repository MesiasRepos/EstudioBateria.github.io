const supabaseClient = window.supabase.createClient(
  'https://xpkztrgixrcggzuyldlg.supabase.co',
  'sb_publishable_mQXSnCs9-HXhtoUIfEhanQ_AlFaOoj4'
);
const suggestionsForm = document.querySelector('#sugerencias-form');
if (suggestionsForm) {
  const status = document.querySelector('#sugerencias-estado');
  suggestionsForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!suggestionsForm.reportValidity()) return;
    const data = new FormData(suggestionsForm);
    if (data.get('autorizacion') !== 'v1') {
      status.textContent = 'Actualiza la página y marca la autorización antes de enviar.';
      return;
    }
    const { error } = await supabaseClient.from('sugerencias').insert({
      nombre: data.get('nombre') || null,
      correo: data.get('correo') || null,
      mensaje: data.get('mensaje') + '\n\n[Política de datos v1 aceptada]'
    });
    status.textContent = error ? 'No se pudo enviar. Inténtalo de nuevo.' : 'Gracias. Tu sugerencia fue enviada.';
    if (!error) suggestionsForm.reset();
  });
}
