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

// ------------------------------------------------------------
// Parte que conversa com o servidor (fetch)
// ------------------------------------------------------------
const API = '/api';
const lista = document.getElementById('lista');

// Campos do formulário, na ordem em que aparecem no HTML
const campos = form.querySelectorAll('input');   // [id, cliente, telefone, endereco, quantidade]
const selects = form.querySelectorAll('select'); // [pedido (produto), status]
const campoCliente = campos[1];
const campoTelefone = campos[2];
const campoEndereco = campos[3];
const campoQuantidade = campos[4];
const campoProduto = selects[0];
const campoStatus = selects[1];

// Preenche o campo "Pedido" com o cardápio que vem do banco
async function carregarProdutos() {
    const resposta = await fetch(API + '/produtos');
    const produtos = await resposta.json();
    campoProduto.innerHTML = '';
    for (const p of produtos) {
        const opcao = document.createElement('option');
        opcao.value = p.id;
        opcao.textContent = p.nome + ' - R$ ' + p.preco.toFixed(2);
        campoProduto.appendChild(opcao);
    }
}

// Busca os pedidos no servidor e monta a tabela
async function carregarPedidos() {
    const resposta = await fetch(API + '/pedidos');
    const pedidos = await resposta.json();
    lista.innerHTML = '';

    for (const p of pedidos) {
        const linha = document.createElement('tr');
        const valores = [p.id, p.cliente, p.endereco, p.produto, p.quantidade, 'R$ ' + p.total.toFixed(2), p.status];
        for (const valor of valores) {
            const celula = document.createElement('td');
            celula.textContent = valor;
            linha.appendChild(celula);
        }

        const acoes = document.createElement('td');
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.className = 'salvar';
        btnEditar.addEventListener('click', function () { editar(p); });

        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.className = 'cancelar';
        btnExcluir.addEventListener('click', function () { excluir(p.id); });

        acoes.appendChild(btnEditar);
        acoes.appendChild(btnExcluir);
        linha.appendChild(acoes);
        lista.appendChild(linha);
    }
}

// Joga os dados do pedido no formulário para poder editar
function editar(p) {
    campoId.value = p.id;
    campoCliente.value = p.cliente;
    campoTelefone.value = p.telefone;
    campoEndereco.value = p.endereco;
    campoProduto.value = p.produto_id;
    campoQuantidade.value = p.quantidade;
    campoStatus.value = p.status;
    window.scrollTo(0, 0);
}

async function excluir(id) {
    if (!confirm('Excluir o pedido ' + id + '?')) return;
    const resposta = await fetch(API + '/pedidos/' + id, { method: 'DELETE' });
    const dados = await resposta.json();
    if (resposta.ok) {
        mostrarMensagem(dados.mensagem, 'sucesso');
        carregarPedidos();
    } else {
        mostrarMensagem(dados.erro, 'erro');
    }
}

// Ao clicar em Salvar: se tem id, altera (PUT); se não tem, cadastra (POST)
form.addEventListener('submit', async function (evento) {
    evento.preventDefault();

    const pedido = {
        cliente: campoCliente.value,
        telefone: campoTelefone.value,
        endereco: campoEndereco.value,
        produto_id: campoProduto.value,
        quantidade: campoQuantidade.value,
        status: campoStatus.value
    };

    const editando = campoId.value !== '';
    const url = editando ? API + '/pedidos/' + campoId.value : API + '/pedidos';
    const metodo = editando ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pedido)
        });
        const dados = await resposta.json();

        if (resposta.ok) {
            mostrarMensagem(editando ? 'Pedido alterado!' : 'Pedido cadastrado!', 'sucesso');
            limparFormulario();
            carregarPedidos();
        } else {
            mostrarMensagem(dados.erro, 'erro');
        }
    } catch (e) {
        mostrarMensagem('Não foi possível falar com o servidor', 'erro');
    }
});

carregarProdutos();
carregarPedidos();
