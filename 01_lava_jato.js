// 1. Operação Lava Jato – Controle de Valores Recuperados

const valoresRecuperados = [125000, 87500, 230000, 56000, 145000, 78000, 310000, 95500];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

const totalRecuperado = valoresRecuperados.reduce((total, valor) => total + valor, 0);
const mediaApreensoes = totalRecuperado / valoresRecuperados.length;
const maiorApreensao = Math.max(...valoresRecuperados);
const menorApreensao = Math.min(...valoresRecuperados);
const apreensoesAcimaDe100Mil = valoresRecuperados.filter(valor => valor > 100000);

console.log("=== Operação Lava Jato – Controle de Valores Recuperados ===");
console.log("Valor total recuperado:", formatarMoeda(totalRecuperado));
console.log("Média das apreensões:", formatarMoeda(mediaApreensoes));
console.log("Maior apreensão:", formatarMoeda(maiorApreensao));
console.log("Menor apreensão:", formatarMoeda(menorApreensao));
console.log("Quantidade de apreensões acima de R$ 100.000:", apreensoesAcimaDe100Mil.length);