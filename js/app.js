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

// Converte um valor digitado no formato brasileiro ("5.000,50", "5000,5", "5000") em número.
// Devolve NaN se o texto não for um valor válido.
const lerValor = (texto) => {
  const t = texto.trim();
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t)) return Number(t.replace(/\./g, "").replace(",", "."));
  if (/^\d+(,\d{1,2})?$/.test(t)) return Number(t.replace(",", "."));
  if (/^\d+(\.\d{1,2})?$/.test(t)) return Number(t);
  return NaN;
};

const lerFormulario = () => ({
  nome: document.getElementById("nome").value.trim(),
  idade: Number(document.getElementById("idade").value),
  idadeTexto: document.getElementById("idade").value,
  cargo: document.getElementById("cargo").value,
  salario: lerValor(document.getElementById("salario").value),
});

// Confere os dados e devolve um objeto { campo: mensagem } com os problemas encontrados
const validar = (dados) => {
  const erros = {};
  if (!dados.nome) erros.nome = "Informe o nome.";
  if (!dados.idadeTexto) erros.idade = "Informe a idade.";
  else if (!Number.isInteger(dados.idade) || dados.idade < 14) erros.idade = "A idade deve ser um número inteiro de pelo menos 14 anos.";
  if (!dados.cargo) erros.cargo = "Selecione o cargo.";
  if (Number.isNaN(dados.salario)) erros.salario = "Informe um salário válido, por exemplo 5.000,00 ou 5000,50.";
  return erros;
};

// Marca em vermelho os campos com erro e mostra a mensagem embaixo de cada um
const mostrarErros = (erros) => {
  ["nome", "idade", "cargo", "salario"].forEach((campo) => {
    document.getElementById(campo).classList.toggle("is-invalid", Boolean(erros[campo]));
    document.getElementById(`erro-${campo}`).textContent = erros[campo] || "";
  });
};

const voltarParaCadastro = () => {
  idEditando = null;
  form.reset();
  mostrarErros({});
  btnSalvar.textContent = "Cadastrar";
  tituloForm.textContent = "Cadastrar funcionário";
  btnCancelar.classList.add("d-none");
};

// ---------- tabela ----------
// Desenha a tabela. Se houver texto na busca, mostra só os funcionários encontrados por buscarPorNome.
const renderizarTabela = () => {
  const termo = document.getElementById("busca").value.trim();
  const visiveis = termo ? buscarPorNome(termo) : funcionarios;
  tabela.innerHTML = "";
  if (visiveis.length === 0) {
    tabela.innerHTML = `<tr><td colspan="6" class="text-center text-muted">${termo ? "Nenhum funcionário encontrado." : "Nenhum funcionário cadastrado."}</td></tr>`;
  }
  visiveis.forEach((f) => {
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
      document.getElementById("salario").value = f.salario.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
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
  const erros = validar(dados);
  mostrarErros(erros);
  if (Object.keys(erros).length > 0) {
    console.log("Cadastro não realizado: há campos com erro.");
    return;
  }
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
