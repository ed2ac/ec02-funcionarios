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

// busca por nome (usa a arrow function buscarPorNome do app.js)
document.getElementById("btnBuscar").onclick = function () {
  const termo = document.getElementById("busca").value.trim();
  const encontrados = termo ? buscarPorNome(termo).map((f) => `#${f.id} - ${f.toString()}`) : [];
  document.getElementById("resultadoBusca").innerHTML = termo ? listaHtml(encontrados) : "";
};
