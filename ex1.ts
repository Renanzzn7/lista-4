let teclado = require('prompt-sync')();

let x = parseInt(teclado(`Digite o numero: `));

for (let i = 1; i <= x; i++) {
    if (i % 2 != 0){
        console.log(i)
    }
}