var ContaBancariaSimplificada = /** @class */ (function () {
    function ContaBancariaSimplificada() {
        this.nomeDoCorrentista = "";
        this.saldo = 0;
        this.contaEspecial = false;
    }
    // Método para abrir conta com depósito inicial e opção de ser especial
    ContaBancariaSimplificada.prototype.abreConta = function (nome, deposito, contaEspecial) {
        if (deposito < 0) {
            console.log("Depósito inicial não pode ser negativo.");
            return;
        }
        this.nomeDoCorrentista = nome;
        this.saldo = deposito;
        this.contaEspecial = contaEspecial;
    };
    // Método para abrir uma conta simples
    ContaBancariaSimplificada.prototype.abreContaSimples = function (nome) {
        this.nomeDoCorrentista = nome;
        this.saldo = 0;
        this.contaEspecial = false;
    };
    // Método de depósito
    ContaBancariaSimplificada.prototype.depositar = function (valor) {
        if (valor <= 0) {
            console.log("O valor do depósito deve ser positivo.");
            return;
        }
        this.saldo += valor;
        console.log("Dep\u00F3sito de R$".concat(valor, " realizado com sucesso."));
    };
    // Método de retirada
    ContaBancariaSimplificada.prototype.retirar = function (valor) {
        if (valor <= 0) {
            console.log("O valor da retirada deve ser positivo.");
            return;
        }
        if (valor > this.saldo) {
            console.log("Saldo insuficiente para realizar a retirada.");
            return;
        }
        this.saldo -= valor;
        console.log("Retirada de R$".concat(valor, " realizada com sucesso."));
    };
    // Método para mostrar os dados da conta
    ContaBancariaSimplificada.prototype.mostrarDados = function () {
        console.log("===== Dados da Conta =====");
        console.log("Nome do Correntista:", this.nomeDoCorrentista);
        console.log("Saldo:", this.saldo);
        console.log("Conta Especial:", this.contaEspecial ? "Sim" : "Não");
        console.log("==========================");
    };
    return ContaBancariaSimplificada;
}());
// Criando uma nova instância da conta
var minhaConta = new ContaBancariaSimplificada();
// Teste 1: Abrir conta com depósito e conta especial
minhaConta.abreConta("Maria Silva", 500, true);
minhaConta.mostrarDados();
// Teste 2: Depositar
minhaConta.depositar(200);
// Teste 3: Retirar
minhaConta.retirar(100);
// Teste 4: Mostrar dados atualizados
minhaConta.mostrarDados();
// Teste 5: Criar conta simples
var contaSimples = new ContaBancariaSimplificada();
contaSimples.abreContaSimples("João Santos");
contaSimples.mostrarDados();
