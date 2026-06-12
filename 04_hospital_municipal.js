// 4. Hospital Municipal – Controle de Atendimentos

const temposDeEspera = [15, 22, 10, 35, 18, 27, 12, 40, 16, 25];

const somaTempos = temposDeEspera.reduce((total, tempo) => total + tempo, 0);
const tempoMedio = somaTempos / temposDeEspera.length;
const maiorTempo = Math.max(...temposDeEspera);
const menorTempo = Math.min(...temposDeEspera);
const pacientesMaisDe20Minutos = temposDeEspera.filter(tempo => tempo > 20);

console.log("=== Hospital Municipal – Controle de Atendimentos ===");
console.log("Tempo médio de espera:", `${tempoMedio.toFixed(2)} minutos`);
console.log("Maior tempo registrado:", `${maiorTempo} minutos`);
console.log("Menor tempo registrado:", `${menorTempo} minutos`);
console.log("Quantidade de pacientes que aguardaram mais de 20 minutos:", pacientesMaisDe20Minutos.length);