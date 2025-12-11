let totalNumerosPares = 0;
let totalNumerosImpares = 0;

for (let contador = 0; contador <= 100; contador++) {

    // PRATICANDO LOOPS E OPERADOR TERNÁRIO

//     if (contador % 2 == 0) {
//         totalNumerosPares++;
//     } else {
//         totalNumerosImpares++;
//     }

contador % 2 == 0 ? totalNumerosPares++ : totalNumerosImpares++;

}

console.log('Total de números pares:', totalNumerosPares);
console.log('Total de números impares:', totalNumerosImpares);