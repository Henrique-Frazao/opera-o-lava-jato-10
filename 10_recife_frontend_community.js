// 10. Recife Frontend Community – Evento de Tecnologia

const palestras = [
  { nome: "React", participantes: 80 },
  { nome: "Angular", participantes: 45 },
  { nome: "Vue", participantes: 30 },
  { nome: "IA para Devs", participantes: 120 },
  { nome: "Carreira em Tecnologia", participantes: 95 },
  { nome: "UX/UI Design", participantes: 55 },
  { nome: "Backend com Java", participantes: 110 }
];

const totalParticipantes = palestras.reduce((total, palestra) => total + palestra.participantes, 0);
const mediaParticipantes = totalParticipantes / palestras.length;

const palestraMaisPopular = palestras.reduce((maisPopular, palestra) => {
  return palestra.participantes > maisPopular.participantes ? palestra : maisPopular;
});

const palestraMenosPopular = palestras.reduce((menosPopular, palestra) => {
  return palestra.participantes < menosPopular.participantes ? palestra : menosPopular;
});

const palestrasMaisDe90 = palestras.filter(palestra => palestra.participantes > 90);

const rankingPalestras = [...palestras].sort((a, b) => b.participantes - a.participantes);

console.log("=== Recife Frontend Community – Evento de Tecnologia ===");
console.log("Total de participantes do evento:", totalParticipantes);
console.log("Média de participantes por palestra:", mediaParticipantes.toFixed(2));
console.log("Palestra mais popular:", `${palestraMaisPopular.nome} (${palestraMaisPopular.participantes} participantes)`);
console.log("Palestra menos popular:", `${palestraMenosPopular.nome} (${palestraMenosPopular.participantes} participantes)`);
console.log("Quantidade de palestras com mais de 90 participantes:", palestrasMaisDe90.length);

console.log("\nRanking das palestras da mais popular para a menos popular:");
rankingPalestras.forEach((palestra, indice) => {
  console.log(`${indice + 1}º lugar - ${palestra.nome}: ${palestra.participantes} participantes`);
});