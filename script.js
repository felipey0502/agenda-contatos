const form = document.getElementById('agenda-form');
const inputFiltro = document.getElementById('filtro');
const gridContatos = document.getElementById('lista-contatos');
const totalBadge = document.getElementById('total-contatos');
const editIndexInput = document.getElementById('edit-index');
const btnCancel = document.getElementById('btn-cancel');

let contatos = JSON.parse(localStorage.getItem('pro_agenda')) || [];

const render = (termo = "") => {
    gridContatos.innerHTML = "";
    
    const filtrados = contatos.filter(c => 
        c.nome.toLowerCase().includes(termo.toLowerCase())
    );

    if (filtrados.length === 0) {
        gridContatos.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #64748b; padding: 40px;">Nenhum contato encontrado.</p>`;
    }

    filtrados.forEach((c) => {
        const idx = contatos.indexOf(c);
        const card = document.createElement('div');
        card.className = 'contact-item';
        card.innerHTML = `
            <div class="contact-info">
                <h4>${c.nome}</h4>
                <p><i class="fas fa-envelope"></i> ${c.email}</p>
                <p><i class="fas fa-phone"></i> ${c.telefone}</p>
            </div>
            <div class="contact-actions">
                <button class="btn-icon edit" onclick="prepararEdicao(${idx})" title="Editar"><i class="fas fa-edit"></i></button>
                <button class="btn-icon delete" onclick="excluir(${idx})" title="Excluir"><i class="fas fa-trash"></i></button>
            </div>
        `;
        gridContatos.appendChild(card);
    });

    totalBadge.innerText = `${contatos.length} Contatos`;
    localStorage.setItem('pro_agenda', JSON.stringify(contatos));
};

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const index = parseInt(editIndexInput.value);
    const dados = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value
    };

    if (index === -1) contatos.push(dados);
    else {
        contatos[index] = dados;
        resetarForm();
    }

    form.reset();
    render();
});

window.prepararEdicao = (idx) => {
    const c = contatos[idx];
    document.getElementById('nome').value = c.nome;
    document.getElementById('email').value = c.email;
    document.getElementById('telefone').value = c.telefone;
    
    editIndexInput.value = idx;
    document.getElementById('form-title').innerText = "Editar Contato";
    document.querySelector('#btn-submit span').innerText = "Salvar Alterações";
    btnCancel.classList.remove('hidden');
};

const resetarForm = () => {
    editIndexInput.value = "-1";
    document.getElementById('form-title').innerText = "Novo Contato";
    document.querySelector('#btn-submit span').innerText = "Cadastrar";
    btnCancel.classList.add('hidden');
    form.reset();
};

btnCancel.addEventListener('click', resetarForm);

window.excluir = (idx) => {
    if(confirm("Deseja remover este contato?")) {
        contatos.splice(idx, 1);
        render();
    }
};

inputFiltro.addEventListener('input', (e) => render(e.target.value));

render();