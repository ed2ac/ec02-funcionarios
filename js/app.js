// Dados em memória: array de objetos da classe Funcionario
let funcionarios = [];
let proximoId = 1;
let idEditando = null;   // null = cadastrando; número = id do funcionário em edição

const form = document.getElementById("formFuncionario");
const tabela = document.getElementById("tabelaFuncionarios");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");
const tituloForm = document.getElementById("tituloForm");

// ---------- Exercício 3: manipulação do array com arrow functions ----------
const buscarPorId = (id) => funcionarios.find((f) => f.id === id);
const buscarPorNome = (nome) => funcionarios.filter((f) => f.nome.toLowerCase().includes(nome.toLowerCase()));
const remover = (id) => { funcionarios = funcionarios.filter((f) => f.id !== id); };
const atualizar = (id, dados) => buscarPorId(id).atualizar(dados.nome, dados.idade, dados.cargo, dados.salario);

// Como substituir uma função anônima tradicional por uma arrow function:
//   const buscarPorId = function (id) { return funcionarios.find(function (f) { return f.id === id; }); };
// vira
//   const buscarPorId = (id) => funcionarios.find((f) => f.id === id);
// A arrow function dispensa "function" e, com uma única expressão, também o "return" e as chaves.

const lerFormulario = () => ({
  nome: document.getElementById("nome").value.trim(),
  idade: Number(document.getElementById("idade").value),
  cargo: document.getElementById("cargo").value.trim(),
  salario: Number(document.getElementById("salario").value),
});

const voltarParaCadastro = () => {
  idEditando = null;
  form.reset();
  btnSalvar.textContent = "Cadastrar";
  tituloForm.textContent = "Cadastrar funcionário";
  btnCancelar.classList.add("d-none");
};

// ---------- tabela ----------
const renderizarTabela = () => {
  tabela.innerHTML = "";
  funcionarios.forEach((f) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${f.id}</td><td>${f.nome}</td><td>${f.idade}</td><td>${f.cargo}</td><td>${formatarMoeda(f.salario)}</td>
      <td>
        <button class="btn btn-sm btn-warning btn-editar">Editar</button>
        <button class="btn btn-sm btn-danger btn-excluir">Excluir</button>
      </td>`;

    // Exercício 2: onclick com funções anônimas
    linha.querySelector(".btn-editar").onclick = function () {
      idEditando = f.id;
      document.getElementById("nome").value = f.nome;
      document.getElementById("idade").value = f.idade;
      document.getElementById("cargo").value = f.cargo;
      document.getElementById("salario").value = f.salario;
      btnSalvar.textContent = "Salvar alterações";
      tituloForm.textContent = `Editar funcionário #${f.id}`;
      btnCancelar.classList.remove("d-none");
    };
    linha.querySelector(".btn-excluir").onclick = function () {
      if (confirm(`Excluir ${f.nome}?`)) {
        remover(f.id);
        console.log("Funcionário excluído:", f.toString());
        voltarParaCadastro();
        renderizarTabela();
      }
    };
    tabela.appendChild(linha);
  });
};

// ---------- cadastro e edição ----------
form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const dados = lerFormulario();
  if (idEditando === null) {
    const novo = new Funcionario(proximoId++, dados.nome, dados.idade, dados.cargo, dados.salario);
    funcionarios.push(novo);
    console.log("Funcionário cadastrado:", novo.toString());
  } else {
    atualizar(idEditando, dados);
    console.log("Funcionário atualizado:", buscarPorId(idEditando).toString());
  }
  voltarParaCadastro();
  renderizarTabela();
});

btnCancelar.onclick = function () { voltarParaCadastro(); };

renderizarTabela();
