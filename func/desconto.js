function calcularDesconto(valor) {
  if (isNaN(valor)) {
    throw new Error("O valor inserido precisa ser um número.");
  }

  if (valor <= 0) {
    throw new Error("Valor da compra inválido");
  }

  if (valor >= 100 && valor < 500) {
    return valor * 0.9;
  }

  if (valor >= 500) {
    return valor * 0.8;
  }

  return valor;
}

function classificarCliente(totalCompras) {
  if (totalCompras <= 0 || isNaN(totalCompras)) {
    throw new Error(
      "O valor total de compras precisa ser válido para ser classificado.",
    );
  }

  if (totalCompras < 1000) {
    return "Classificação: Bronze";
  }

  if (totalCompras >= 1000 && totalCompras < 5000) {
    return "Classificação: Prata";
  }

  if (totalCompras >= 5000) {
    return "Classificação: Ouro";
  }

  return totalCompras;
}

module.exports = {
  calcularDesconto,
  classificarCliente,
};
