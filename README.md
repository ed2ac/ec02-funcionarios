# EC02 - Gestão de Funcionários

**Aluno:** Eduardo Alves Carvalho

Sistema simples, em HTML, JavaScript e Bootstrap, para uma startup gerenciar seus funcionários: cadastrar, listar, editar, excluir, buscar e gerar relatórios.

## Funcionalidades

- **Classe `Funcionario`:** construtor, métodos de acesso (`get`/`set`), `atualizar()` e `toString()`. Os funcionários ficam em um array de objetos dessa classe.
- **Cadastro e listagem:** formulário (nome, idade, cargo e salário) e tabela com os dados.
- **Editar e excluir:** botões em cada linha, com `onclick` e funções anônimas. Ao editar, os dados vão para o formulário e são atualizados pelos métodos da classe.
- **Arrow functions:** busca por id e por nome, remoção e atualização do array. O `app.js` mostra, em comentário, a mesma função escrita das duas formas.
- **Relatórios:** salários acima de R$ 5.000 (`filter`), média salarial (`reduce`), cargos sem repetição (`new Set`) e nomes em maiúsculo (`map`).

## Estrutura

```
index.html          página: formulário, tabela, busca e relatórios
js/Funcionario.js   classe Funcionario
js/app.js           cadastro, edição, exclusão e tabela
js/relatorios.js    relatórios e busca por nome
Dockerfile          imagem nginx com o projeto
docker-compose.yml  ambiente de desenvolvimento
```

## Como executar

```
docker compose up
```

Depois, abrir http://localhost:8080. Sem Docker, também é possível abrir o `index.html` direto no navegador.
