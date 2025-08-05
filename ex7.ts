let teclado = require(`prompt-sync`)();

let n = parseInt(teclado("Digite um número: "));

for (let i = 1; i <= n; i++) {
    let primeiro = i;
    let segundo = i * i;
    let terceiro = i * i * i;
    console.log(`${primeiro} ${segundo} ${terceiro}`);
}