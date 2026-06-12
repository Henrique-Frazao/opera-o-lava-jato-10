// 7. Biblioteca Municipal – Empréstimos de Livros

const categorias = [
  { nome: "Programação", emprestimos: 12 },
  { nome: "Matemática", emprestimos: 8 },
  { nome: "Ficção", emprestimos: 15 },
  { nome: "História", emprestimos: 10 },
  { nome: "Biografia", emprestimos: 5 },
  { nome: "Ciências", emprestimos: 11 },
  { nome: "Tecnologia", emprestimos: 14 }
];

const totalLivros = categorias.reduce((total, categoria) => total + categoria.emprestimos, 0);
const mediaEmprestimos = totalLivros / categorias.length;

const categoriaMaisProcurada = categorias.reduce((maior, categoria) => {
  return categoria.emprestimos > maior.emprestimos ? categoria : maior;
});

const categoriaMenosProcurada = categorias.reduce((menor, categoria) => {
  return categoria.emprestimos < menor.emprestimos ? categoria : menor;
});

const categoriasMaisDe10 = categorias.filter(categoria => categoria.emprestimos > 10);

console.log("=== Biblioteca Municipal – Empréstimos de Livros ===");
console.log("Total de livros emprestados:", totalLivros);
console.log("Categoria mais procurada:", `${categoriaMaisProcurada.nome} (${categoriaMaisProcurada.emprestimos} empréstimos)`);
console.log("Categoria menos procurada:", `${categoriaMenosProcurada.nome} (${categoriaMenosProcurada.emprestimos} empréstimos)`);
console.log("Média de empréstimos por categoria:", mediaEmprestimos.toFixed(2));
console.log("Quantidade de categorias com mais de 10 empréstimos:", categoriasMaisDe10.length);