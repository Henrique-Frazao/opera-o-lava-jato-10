// 6. Feira de Tecnologia – Controle de Inscrições

const palestras = [
  { nome: "IA Generativa", inscritos: 120 },
  { nome: "Java Moderno", inscritos: 85 },
  { nome: "React Avançado", inscritos: 95 },
  { nome: "Cibersegurança", inscritos: 60 },
  { nome: "Cloud Computing", inscritos: 140 },
  { nome: "Desenvolvimento Mobile", inscritos: 75 }
];

const totalInscritos = palestras.reduce((total, palestra) => total + palestra.inscritos, 0);
const mediaParticipantes = totalInscritos / palestras.length;

const palestraMaisInscritos = palestras.reduce((maior, palestra) => {
  return palestra.inscritos > maior.inscritos ? palestra : maior;
});

const palestraMenosInscritos = palestras.reduce((menor, palestra) => {
  return palestra.inscritos < menor.inscritos ? palestra : menor;
});

const palestrasAcimaDe100 = palestras.filter(palestra => palestra.inscritos > 100);

console.log("=== Feira de Tecnologia – Controle de Inscrições ===");
console.log("Total de inscritos no evento:", totalInscritos);
console.log("Média de participantes por palestra:", mediaParticipantes.toFixed(2));
console.log("Palestra com mais inscritos:", `${palestraMaisInscritos.nome} (${palestraMaisInscritos.inscritos} inscritos)`);
console.log("Palestra com menos inscritos:", `${palestraMenosInscritos.nome} (${palestraMenosInscritos.inscritos} inscritos)`);
console.log("Quantidade de palestras com mais de 100 participantes:", palestrasAcimaDe100.length);