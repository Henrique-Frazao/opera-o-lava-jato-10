// 9. Cinema – Relatório de Público

const filmes = [
  { nome: "Vingadores", ingressos: 150 },
  { nome: "Avatar", ingressos: 120 },
  { nome: "Jurassic World", ingressos: 90 },
  { nome: "Minecraft", ingressos: 180 },
  { nome: "Superman", ingressos: 140 },
  { nome: "Missão Impossível", ingressos: 110 }
];

const totalIngressos = filmes.reduce((total, filme) => total + filme.ingressos, 0);
const mediaPublico = totalIngressos / filmes.length;

const filmeMaisAssistido = filmes.reduce((maisAssistido, filme) => {
  return filme.ingressos > maisAssistido.ingressos ? filme : maisAssistido;
});

const filmeMenosAssistido = filmes.reduce((menosAssistido, filme) => {
  return filme.ingressos < menosAssistido.ingressos ? filme : menosAssistido;
});

const filmesAcimaDe130 = filmes.filter(filme => filme.ingressos > 130);

console.log("=== Cinema – Relatório de Público ===");
console.log("Total de ingressos vendidos:", totalIngressos);
console.log("Filme mais assistido:", `${filmeMaisAssistido.nome} (${filmeMaisAssistido.ingressos} ingressos)`);
console.log("Filme menos assistido:", `${filmeMenosAssistido.nome} (${filmeMenosAssistido.ingressos} ingressos)`);
console.log("Média de público por filme:", mediaPublico.toFixed(2));
console.log("Quantidade de filmes com mais de 130 espectadores:", filmesAcimaDe130.length);