class ContaBancariaSimplificada {
    private nomeDoCorrentista: string;
    private saldo: number;
    private contaEspecial: boolean;

    constructor() {
        this.nomeDoCorrentista = "";
        this.saldo = 0;
        this.contaEspecial = false;
    }

    // Método para abrir conta com depósito inicial e opção de ser especial
    abreConta(nome: string, deposito: number, contaEspecial: boolean): void {
        if (deposito < 0) {
            console.log("Depósito inicial não pode ser negativo.");
            return;
        }
        this.nomeDoCorrentista = nome;
        this.saldo = deposito;
        this.contaEspecial = contaEspecial;
    }

    // Método para abrir uma conta simples
    abreContaSimples(nome: string): void {
        this.nomeDoCorrentista = nome;
        this.saldo = 0;
        this.contaEspecial = false;
    }

    // Método de depósito
    depositar(valor: number): void {
        if (valor <= 0) {
            console.log("O valor do depósito deve ser positivo.");
            return;
        }
        this.saldo += valor;
        console.log(`Depósito de R$${valor} realizado com sucesso.`);
    }

    // Método de retirada
    retirar(valor: number): void {
        if (valor <= 0) {
            console.log("O valor da retirada deve ser positivo.");
            return;
        }
        if (valor > this.saldo) {
            console.log("Saldo insuficiente para realizar a retirada.");
            return;
        }
        this.saldo -= valor;
        console.log(`Retirada de R$${valor} realizada com sucesso.`);
    }

    // Método para mostrar os dados da conta
    mostrarDados(): void {
        console.log("===== Dados da Conta =====");
        console.log("Nome do Correntista:", this.nomeDoCorrentista);
        console.log("Saldo:", this.saldo);
        console.log("Conta Especial:", this.contaEspecial ? "Sim" : "Não");
        console.log("==========================");
    }
}
// Criando uma nova instância da conta
const minhaConta = new ContaBancariaSimplificada();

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
const contaSimples = new ContaBancariaSimplificada();
contaSimples.abreContaSimples("João Santos");
contaSimples.mostrarDados();
