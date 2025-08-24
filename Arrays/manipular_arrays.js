// Array
let n = [8.5, 7.2, 9.0, 6.8, 8.7];

// Operações básicas
console.log(n[0], n[n.length-1]); // primeiro, último
n.push(9.5);                      // adicionar
n.shift();                        // remover primeiro
console.log(n);                   // exibir

// Processamento
n.forEach(x => console.log(x));   // iterar
let m = n.reduce((a,b)=>a+b)/n.length; // média
let f = n.filter(x => x>7);       // filtrar
n.sort((a,b)=>a-b);              // ordenar
console.log(n.includes(6.5));    // buscar
console.log(n.indexOf(8.0));     // índice  
let q = n.map(x => x**2);        // quadrado