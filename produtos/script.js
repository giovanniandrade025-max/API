const mensagem = document.getElementById('mensagem');
const form = document.getElementById("form");
const campoId = document.getElementById('id');
const btnCancelar = document.getElementById('cancelar');


function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = tipo;

    setTimeout(function () {
        mensagem.textContent = ''
    }, 4000);
}
function limparFormulario() {
    form.reset();
    campoId.value = ''
}
btnCancelar.addEventListener('click', limparFormulario);