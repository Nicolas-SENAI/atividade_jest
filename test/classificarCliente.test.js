const { classificarCliente } = require("../func/desconto");

describe("classificarCliente", () => {
  test("Compra total de R$0.01", () => {
    expect(classificarCliente(0.01)).toBe("Classificação: Bronze");
  });

  test("Compra total de R$500.00", () => {
    expect(classificarCliente(500)).toBe("Classificação: Bronze");
  });

  test("Compra total de R$999.99", () => {
    expect(classificarCliente(999.99)).toBe("Classificação: Bronze");
  });

  test("Compra total de R$1000.00", () => {
    expect(classificarCliente(1000)).toBe("Classificação: Prata");
  });

  test("Compra total de R$1000.01", () => {
    expect(classificarCliente(1000.01)).toBe("Classificação: Prata");
  });

  test("Compra total de R$4999.99", () => {
    expect(classificarCliente(4999.99)).toBe("Classificação: Prata");
  });

  test("Compra total de R$5000.00", () => {
    expect(classificarCliente(5000)).toBe("Classificação: Ouro");
  });

  test("Compra total de R$5000.01", () => {
    expect(classificarCliente(5000.01)).toBe("Classificação: Ouro");
  });
});

describe("Teste de erros", () => {
  test("Compra total de R$0.00", () => {
    expect(() => classificarCliente(0)).toThrow(
      "O valor total de compras precisa ser válido para ser classificado.",
    );
  });

  test("Compra total de R$-500.00", () => {
    expect(() => classificarCliente(-500)).toThrow(
      "O valor total de compras precisa ser válido para ser classificado.",
    );
  });

  test("Compra total de R$-999.99", () => {
    expect(() => classificarCliente(-999.99)).toThrow(
      "O valor total de compras precisa ser válido para ser classificado.",
    );
  });

  test("Compra total de R$-1000.00", () => {
    expect(() => classificarCliente(-1000)).toThrow(
      "O valor total de compras precisa ser válido para ser classificado.",
    );
  });

  test("Compra total de R$-4999.99", () => {
    expect(() => classificarCliente(-4999.99)).toThrow(
      "O valor total de compras precisa ser válido para ser classificado.",
    );
  });

  test("Compra total de R$-5000.00", () => {
    expect(() => classificarCliente(-5000)).toThrow(
      "O valor total de compras precisa ser válido para ser classificado.",
    );
  });
});
