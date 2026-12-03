// Exercício 4: relatórios com map, filter, reduce e Set
const resultado = document.getElementById("resultadoRelatorio");

const mostrar = (titulo, conteudo) => { resultado.innerHTML = `<h6>${titulo}</h6>${conteudo}`; };
const listaHtml = (itens) =>
  itens.length ? `<ul class="mb-0">${itens.map((i) => `<li>${i}</li>`).join("")}</ul>`
               : "<p class='mb-0'>Nenhum funcionário encontrado.</p>";

document.getElementById("relSalarioAlto").onclick = function () {
  const lista = funcionarios.filter((f) => f.salario > 5000).map((f) => f.toString());
  mostrar("Funcionários com salário maior que R$ 5.000", listaHtml(lista));
};

document.getElementById("relMediaSalarial").onclick = function () {
  const total = funcionarios.reduce((soma, f) => soma + f.salario, 0);
  const media = funcionarios.length ? total / funcionarios.length : 0;
  mostrar("Média salarial", `<p class="mb-0">${formatarMoeda(media)}</p>`);
};

document.getElementById("relCargos").onclick = function () {
  const cargos = [...new Set(funcionarios.map((f) => f.cargo))];   // Set elimina repetições
  mostrar("Cargos únicos", listaHtml(cargos));
};

document.getElementById("relNomes").onclick = function () {
  mostrar("Nomes em maiúsculo", listaHtml(funcionarios.map((f) => f.nome.toUpperCase())));
};

// busca por nome: a tabela é redesenhada a cada letra digitada (renderizarTabela usa buscarPorNome)
document.getElementById("busca").oninput = function () {
  renderizarTabela();
};

document.getElementById("btnLimparBusca").onclick = function () {
  document.getElementById("busca").value = "";
  renderizarTabela();
};
