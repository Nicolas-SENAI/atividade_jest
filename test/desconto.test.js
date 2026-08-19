const { calcularDesconto } = require("../func/desconto");

describe("calcularDesconto", () => {
  test("Compra de R$50.00 ", () => {
    expect(calcularDesconto(50)).toBe(50);
  });

  test("Compra de R$99.00 ", () => {
    expect(calcularDesconto(99)).toBe(99);
  });

  test("Compra de R$100 ", () => {
    expect(calcularDesconto(100)).toBe(90);
  });

  test("Compra de R$100.99 ", () => {
    expect(parseFloat(calcularDesconto(100.99).toFixed(2))).toBe(90.89);
  });

  test("Compra de R$499.99 ", () => {
    expect(parseFloat(calcularDesconto(499.99).toFixed(2))).toBe(449.99);
  });

  test("Compra de R$500.00 ", () => {
    expect(calcularDesconto(500)).toBe(400);
  });

  test("Compra de R$500.99 ", () => {
    expect(parseFloat(calcularDesconto(500.99).toFixed(2))).toBe(400.79);
  });

  test("Compra de R$1000.00 ", () => {
    expect(calcularDesconto(1000)).toBe(800.0);
  });
});

describe("Testes de erros", () => {
  test("Compra de R$0.00 ", () => {
    expect(() => calcularDesconto(0)).toThrow("Valor da compra inválido");
  });

  test("Compra de R$-50.00 ", () => {
    expect(() => calcularDesconto(-50)).toThrow("Valor da compra inválido");
  });

  test("Compra de R$-99.00 ", () => {
    expect(() => calcularDesconto(-99)).toThrow("Valor da compra inválido");
  });

  test("Compra de R$-100.00 ", () => {
    expect(() => calcularDesconto(-100)).toThrow("Valor da compra inválido");
  });

  test("Compra de R$-100.99 ", () => {
    expect(() => calcularDesconto(-100.99)).toThrow("Valor da compra inválido");
  });

  test("Compra de R$-499.00 ", () => {
    expect(() => calcularDesconto(-499)).toThrow("Valor da compra inválido");
  });

  test("Compra de R$-500.00 ", () => {
    expect(() => calcularDesconto(-500)).toThrow("Valor da compra inválido");
  });

  test("Compra de R$-500.99 ", () => {
    expect(() => calcularDesconto(-500.99)).toThrow("Valor da compra inválido");
  });

  test("Compra de R$-1000.00 ", () => {
    expect(() => calcularDesconto(-1000)).toThrow("Valor da compra inválido");
  });

  test("Compra de valor com letra ", () => {
    expect(() => calcularDesconto("a")).toThrow(
      "O valor inserido precisa ser um número.",
    );
  });
});
