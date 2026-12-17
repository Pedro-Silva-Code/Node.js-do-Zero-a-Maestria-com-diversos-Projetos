console.log(process.argv);

const name = process.argv.slice(2);
console.log(name[0].split("=")[1])