function calcularDesconto(valorCompra, valorDesconto){
    //Cálculo o valor final da compra
    const valorFinalDaCompra = valorCompra - valorDesconto;
    //Retorno o valor calculado ao usuário
    return valorFinalDaCompra;
}
module.exports = {
    calcularDesconto
}