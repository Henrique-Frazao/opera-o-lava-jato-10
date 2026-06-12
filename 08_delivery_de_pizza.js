// 8. Delivery de Pizza – Controle de Pedidos

const pedidos = [
  { pizza: "Calabresa", valor: 45 },
  { pizza: "Portuguesa", valor: 52 },
  { pizza: "Frango com Catupiry", valor: 58 },
  { pizza: "Quatro Queijos", valor: 55 },
  { pizza: "Marguerita", valor: 48 },
  { pizza: "Bacon Especial", valor: 62 },
  { pizza: "Chocolate", valor: 40 }
];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

const faturamentoNoite = pedidos.reduce((total, pedido) => total + pedido.valor, 0);
const valorMedioPedidos = faturamentoNoite / pedidos.length;

const pizzaMaisCara = pedidos.reduce((maisCara, pedido) => {
  return pedido.valor > maisCara.valor ? pedido : maisCara;
});

const pizzaMaisBarata = pedidos.reduce((maisBarata, pedido) => {
  return pedido.valor < maisBarata.valor ? pedido : maisBarata;
});

const pedidosAcimaDe50 = pedidos.filter(pedido => pedido.valor > 50);

console.log("=== Delivery de Pizza – Controle de Pedidos ===");
console.log("Faturamento da noite:", formatarMoeda(faturamentoNoite));
console.log("Pizza mais cara:", `${pizzaMaisCara.pizza} - ${formatarMoeda(pizzaMaisCara.valor)}`);
console.log("Pizza mais barata:", `${pizzaMaisBarata.pizza} - ${formatarMoeda(pizzaMaisBarata.valor)}`);
console.log("Valor médio dos pedidos:", formatarMoeda(valorMedioPedidos));
console.log("Quantidade de pedidos com valor superior a R$ 50:", pedidosAcimaDe50.length);