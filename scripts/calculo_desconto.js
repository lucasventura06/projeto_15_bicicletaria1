function calcularDesconto(preco, desconto) {
  const valorDoDesconto = preco * desconto / 100;
  const precoFinal = preco - valorDoDesconto;
  return precoFinal;
}