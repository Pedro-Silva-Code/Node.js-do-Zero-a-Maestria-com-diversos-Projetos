const minimist = require("minimist");

const nome = minimist(process.argv)

console.log(nome.nome)