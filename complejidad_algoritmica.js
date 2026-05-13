function medirTiempo(fn, ...args) {
  const inicio = performance.now();
  const resultado = fn(...args);
  const fin = performance.now();
  console.log(`Tiempo de ejecución: ${fin - inicio} ms`);
  return resultado;
}


function medirTiempoConsole(nombre, fn, ...args) {
  console.time(nombre);
  const resultado = fn(...args);
  console.timeEnd(nombre);
  return resultado;
}


function factorial(numero) {                          // CE: O(1)
  let resultado = 1;                                  // CT: O(1) | CE: O(1)

  for (let i = 2; i <= numero; i += 1) {             // CT: O(n) | CE: O(1)
    resultado *= i;                                   // CT: O(1)
  }

  return resultado;                                   // CT: O(1)
}

// Prueba
console.log("Factorial de 5:", factorial(5));         // 120
console.log("Factorial de 10:", factorial(10));       // 3628800



function fibonacci(numero) {                          // CE: O(1)
  const secuenciaFibonacci = [1];                    // CT: O(1) | CE: O(1)
  let valorPrevio = 0;                               // CT: O(1) | CE: O(1)
  let valorActual = 1;                               // CT: O(1) | CE: O(1)

  if (numero === 1) {                                // CT: O(1)
    return secuenciaFibonacci;                       // CT: O(1)
  }

  let i = numero - 1;                               // CT: O(1) | CE: O(1)

  while (i) {                                        // CT: O(n) | CE: O(1)
    valorActual += valorPrevio;                      // CT: O(1)
    valorPrevio = valorActual - valorPrevio;         // CT: O(1)
    secuenciaFibonacci.push(valorActual);            // CT: O(1)
    i -= 1;                                          // CT: O(1)
  }

  return secuenciaFibonacci;                         // CT: O(1)
}

// Prueba
console.log("Fibonacci(8):", fibonacci(8));   // [1,1,2,3,5,8,13,21]





function isPowerOfTwo(n) {                             // CE: O(1)
  if (n < 1) {                                         // CT: O(1)
    return false;                                      // CT: O(1)
  }

  let numeroDividido = n;                              // CT: O(1) | CE: O(1)
  while (numeroDividido !== 1) {                       // CT: O(n)
    if (numeroDividido % 2 !== 0) {                    // CT: O(1)
      return false;                                    // CT: O(1)
    }
    numeroDividido = numeroDividido / 2;               // CT: O(1)
  }

  return true;                                         // CT: O(1)
}

// Prueba
console.log("isPowerOfTwo(8):", isPowerOfTwo(8));    // true
console.log("isPowerOfTwo(10):", isPowerOfTwo(10));  // false
console.log("isPowerOfTwo(16):", isPowerOfTwo(16));  // true



function primalidadTest(numero) {                      // CE: O(1)
  if (numero <= 3) {                                   // CT: O(1)
    return true;                                       // CT: O(1)
  }

  if (numero % 1 !== 0) {                             // CT: O(1)
    return false;                                      // CT: O(1)
  }

  if (numero <= 1) {                                   // CT: O(1)
    return false;                                      // CT: O(1)
  }

  if (numero % 2 === 0) {                             // CT: O(1)
    return false;                                      // CT: O(1)
  }

  const limiteDivisor = Math.sqrt(numero);             // CT: O(1) | CE: O(1)
  for (let divisor = 3; divisor <= limiteDivisor; divisor += 2) { // CT: O(n) | CE: O(1)
    if (numero % divisor === 0) {                      // CT: O(1)
      return false;                                    // CT: O(1)
    }
  }

  return true;                                         // CT: O(1)
}

// Prueba
console.log("primalidadTest(7):", primalidadTest(7));   // true
console.log("primalidadTest(12):", primalidadTest(12)); // false
console.log("primalidadTest(13):", primalidadTest(13)); // true



function linearSearch(arreglo, clave) {               // CE: O(n)
  for (let indice = 0; indice < arreglo.length; indice++) { // CT: O(n) | CE: O(1)
    if (arreglo[indice] === clave) {                  // CT: O(1)
      return indice;                                  // CT: O(1)
    }
  }
  return -1;                                          // CT: O(1)
}

// Prueba
const arr = [3, 7, 1, 9, 4, 6];
console.log("linearSearch([3,7,1,9,4,6], 9):", linearSearch(arr, 9));  // 3
console.log("linearSearch([3,7,1,9,4,6], 5):", linearSearch(arr, 5));  // -1


// +1+1+1)) + 1 = 4n² + 2 → O(n²)

function bubbleSort(arreglo) {                        // CE: O(n)
  let longitud = arreglo.length;                     // CT: O(1) | CE: O(1)

  for (let i = 0; i < longitud; i++) {               // CT: O(n) | CE: O(1)
    for (let j = 0; j < longitud; j++) {             // CT: O(n) | CE: O(1)
      if (arreglo[j] > arreglo[j + 1]) {            // CT: O(1)
        let temporal = arreglo[j];                   // CT: O(1) | CE: O(1)
        arreglo[j] = arreglo[j + 1];                // CT: O(1)
        arreglo[j + 1] = temporal;                  // CT: O(1)
      }
    }
  }
  return arreglo;                                    // CT: O(1)
}

// Prueba
console.log("bubbleSort([64,34,25,12,22,11,90]):", bubbleSort([64, 34, 25, 12, 22, 11, 90]));
// [11, 12, 22, 25, 34, 64, 90]



function selectionSort(arreglo) {                     // CE: O(n)
  let longitud = arreglo.length;                     // CT: O(1) | CE: O(1)

  for (let i = 0; i < longitud; i++) {               // CT: O(n) | CE: O(1)
    let minimo = i;                                  // CT: O(1) | CE: O(1)
    for (let j = i + 1; j < longitud; j++) {        // CT: O(n) | CE: O(1)
      if (arreglo[j] < arreglo[minimo]) {           // CT: O(1)
        minimo = j;                                  // CT: O(1)
      }
    }
    if (minimo != i) {                               // CT: O(1)
      let temporal = arreglo[i];                    // CT: O(1) | CE: O(1)
      arreglo[i] = arreglo[minimo];                 // CT: O(1)
      arreglo[minimo] = temporal;                   // CT: O(1)
    }
  }
  return arreglo;                                    // CT: O(1)
}

console.log("selectionSort([64,25,12,22,11]):", selectionSort([64, 25, 12, 22, 11]));


const SPACEX_API = "https://api.spacexdata.com/v3/launches";


async function algoritmoAlfa(payloadId, payloadAPI) {
  let respuesta = await fetch(payloadAPI);           // CT: O(1) - llamada a API
  let data = await respuesta.json();                 // CT: O(1)

  for (let i = 0; i < data.length; i++) {           // CT: O(n)
    let payloads = data[i].rocket.second_stage["payloads"];
    for (let j = 0; j < payloads.length; j++) {     // CT: O(n)
      if (payloadId == payloads[j].payload_id) {    // CT: O(1)
        return true;
      }
    }
  }
  return false;
}

async function algoritmoBeta(payloadId, payloadAPI) {
  // Función auxiliar: CT: O(n) - recorre arreglo1
  let arreglosCoinciden = (arreglo1, arreglo2) => {
    if (arreglo1.length != arreglo2.length) {
      return false;
    }
    for (let i = 0; i < arreglo1.length; i++) {    // CT: O(n)
      if (arreglo1[i] != arreglo2[i]) {
        return false;
      }
    }
    return true;
  };

  let respuesta = await fetch(payloadAPI);
  let data = await respuesta.json();
  let payloadIdArray = payloadId.split("");         // CT: O(n) | CE: O(n) ← espacio auxiliar

  for (let i = 0; i < data.length; i++) {           // CT: O(n)
    let payloads = data[i].rocket.second_stage.payloads;
    for (let j = 0; j < payloads.length; j++) {     // CT: O(n)
      // arreglosCoinciden → CT: O(n) → total: O(n³)
      if (arreglosCoinciden(payloadIdArray, payloads[j].payload_id.split(""))) {
        return true;
      }
    }
  }
  return false;
}

async function algoritmoDelta(payloadId, payloadAPI) {
  let respuesta = await fetch(payloadAPI);
  let data = await respuesta.json();
  let listaDePayloads = [];                          // CE: O(1) → crece a O(n)
  let longitudData = data.length;                    // CT: O(1) | CE: O(1)

  for (let i = 0; i < longitudData; i++) {           // CT: O(n)
    let payloads = data[i].rocket;
    listaDePayloads.push(...payloads.second_stage["payloads"]); 
  }

  for (let i = 0; i < listaDePayloads.length; i++) { 
    let localPayloadId = listaDePayloads[i].payload_id;
    if (localPayloadId == payloadId) {
      return true;                                   
    }
  
  }
  return false;                                      
}

if (typeof module !== 'undefined') {
  module.exports = {
    factorial,
    fibonacci,
    isPowerOfTwo,
    primalidadTest,
    linearSearch,
    bubbleSort,
    selectionSort,
    algoritmoAlfa,
    algoritmoBeta,
    algoritmoDelta,
  };
}