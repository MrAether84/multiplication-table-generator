const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Comando para limpar o terminal
const limparTela = "\x1b[2J\x1b[3J\x1b[H";

// Interface inicial
function interfaceTabuada() {

    process.stdout.write(limparTela);

    console.log(`
╔════════════════════════════════╗
║       Gerador de Tabuada       ║
╚════════════════════════════════╝
`);

    rl.question("Digite um número: ", (numeroEntrada) => {

        const numero = Number(numeroEntrada);

        // Validação do número
        if (numeroEntrada.trim() === "" || !Number.isFinite(numero)) {
            console.log("Número inválido!");
            rl.close();
            return;
        }

        rl.question("Multiplicar até qual número? ", (limiteEntrada) => {

            const limite = Number(limiteEntrada);

            // Validação do limite
            if (!Number.isSafeInteger(limite) || limite < 1) {
                console.log("Digite um número inteiro positivo!");
                rl.close();
                return;
            }

            process.stdout.write(limparTela);

            console.log(`
╔════════════════════════════════╗
║       Resultado da Tabuada     ║
╠════════════════════════════════╣`);

            // Laço de repetição da tabuada
            for (let i = 1; i <= limite; i++) {

                const resultado = numero * i;
                const linha = `${numero} x ${i} = ${resultado}`;

                console.log(`║ ${linha.padEnd(31)}║`);
            }

            console.log("╚════════════════════════════════╝");

            // Perguntar se deseja continuar
            rl.question("\nGerar outra tabuada? (s/n): ", (resposta) => {

                if (resposta.trim().toLowerCase() === "s") {
                    interfaceTabuada();
                } else {
                    console.log("Programa encerrado!");
                    rl.close();
                }
            });
        });
    });
}

// Iniciar o programa
interfaceTabuada();
