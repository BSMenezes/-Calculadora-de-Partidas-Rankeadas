function calcularRank() {
  const wins = parseInt(document.getElementById("wins").value);
  const losses = parseInt(document.getElementById("losses").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(wins) || isNaN(losses)) {
    resultado.textContent = "Por favor, insira valores válidos.";
    return;
  }

  const saldo = wins - losses;
  let nivel = "";

  if (saldo < 10) nivel = "Ferro";
  else if (saldo < 20) nivel = "Bronze";
  else if (saldo < 50) nivel = "Prata";
  else if (saldo < 80) nivel = "Ouro";
  else if (saldo < 90) nivel = "Diamante";
  else if (saldo < 100) nivel = "Lendário";
  else nivel = "Imortal";

  resultado.textContent = `O Herói tem saldo de ${saldo} e está no nível ${nivel}.`;
}
