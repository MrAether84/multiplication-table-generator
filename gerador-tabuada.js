const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Comando para limpar o terminal
const limparTela = "\x1b[2J\x1b[3J\x1b[H";

