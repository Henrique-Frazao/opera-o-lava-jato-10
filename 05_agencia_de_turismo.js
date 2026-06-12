// 5. Agência de Turismo – Pacotes de Viagem

const pacotes = [
  { destino: "Recife", dias: 5, valor: 1500 },
  { destino: "Gramado", dias: 7, valor: 3200 },
  { destino: "Salvador", dias: 4, valor: 1800 },
  { destino: "Rio de Janeiro", dias: 6, valor: 2500 },
  { destino: "Porto Seguro", dias: 5, valor: 2100 },
  { destino: "Fernando de Noronha", dias: 4, valor: 4500 }
];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

const quantidadePacotes = pacotes.length;
const valorTotal = pacotes.reduce((total, pacote) => total + pacote.valor, 0);
const valorMedio = valorTotal / quantidadePacotes;

const destinoMaisCaro = pacotes.reduce((maisCaro, pacote) => {
  return pacote.valor > maisCaro.valor ? pacote : maisCaro;
});

const destinoMaisBarato = pacotes.reduce((maisBarato, pacote) => {
  return pacote.valor < maisBarato.valor ? pacote : maisBarato;
});

const destinosAcimaDe2000 = pacotes.filter(pacote => pacote.valor > 2000);
const destinosCom5DiasOuMais = pacotes.filter(pacote => pacote.dias >= 5);

console.log("=== Agência de Turismo – Pacotes de Viagem ===");

console.log("Destinos cadastrados:");
pacotes.forEach(pacote => {
  console.log(`- ${pacote.destino}: ${pacote.dias} dias por ${formatarMoeda(pacote.valor)}`);
});

console.log("Quantidade de pacotes cadastrados:", quantidadePacotes);
console.log("Valor total de todos os pacotes:", formatarMoeda(valorTotal));
console.log("Valor médio dos pacotes:", formatarMoeda(valorMedio));
console.log("Destino mais caro:", `${destinoMaisCaro.destino} - ${formatarMoeda(destinoMaisCaro.valor)}`);
console.log("Destino mais barato:", `${destinoMaisBarato.destino} - ${formatarMoeda(destinoMaisBarato.valor)}`);

console.log("Destinos com valor superior a R$ 2.000:");
destinosAcimaDe2000.forEach(pacote => {
  console.log(`- ${pacote.destino}: ${formatarMoeda(pacote.valor)}`);
});

console.log("Quantidade de destinos com duração igual ou superior a 5 dias:", destinosCom5DiasOuMais.length);