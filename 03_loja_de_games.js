// 3. Loja de Games – Relatório de Vendas

const jogos = [
  { nome: "FIFA 27", preco: 350 },
  { nome: "GTA VI", preco: 420 },
  { nome: "Minecraft", preco: 120 },
  { nome: "EA FC 27", preco: 380 },
  { nome: "Call of Duty", preco: 310 },
  { nome: "Red Dead Redemption 2", preco: 280 },
  { nome: "The Witcher 4", preco: 450 }
];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

const faturamentoTotal = jogos.reduce((total, jogo) => total + jogo.preco, 0);
const valorMedio = faturamentoTotal / jogos.length;

const jogoMaisCaro = jogos.reduce((maisCaro, jogo) => {
  return jogo.preco > maisCaro.preco ? jogo : maisCaro;
});

const jogoMaisBarato = jogos.reduce((maisBarato, jogo) => {
  return jogo.preco < maisBarato.preco ? jogo : maisBarato;
});

const jogosAcimaDe300 = jogos.filter(jogo => jogo.preco > 300);

console.log("=== Loja de Games – Relatório de Vendas ===");
console.log("Faturamento total:", formatarMoeda(faturamentoTotal));
console.log("Valor médio dos produtos vendidos:", formatarMoeda(valorMedio));
console.log("Jogo mais caro:", `${jogoMaisCaro.nome} - ${formatarMoeda(jogoMaisCaro.preco)}`);
console.log("Jogo mais barato:", `${jogoMaisBarato.nome} - ${formatarMoeda(jogoMaisBarato.preco)}`);
console.log("Quantidade de jogos vendidos por mais de R$ 300:", jogosAcimaDe300.length);