/* HTML, CSS Y JS SON 3 TECNOLOGIAS FUNDAMENTALES PARA EL DESARROLLO WEB
HTML: (HYPERTEXT MARKUP LANGUAGE) ES EL LENGUAJE DE MARCADO UTILIZADO PARA
ESTRUCTURAR EL CONTENIDO DE UNA PAGINA WEB, EMPLEA ETIQUETAS PARA DEFINIR 
LA JERARQUIA DE LOS ELEMENTOS, ES COMO EL ESQUELETO DE NUESTRA WEB TRABAJA
ORGANIZANDO EL CONTENIDO COMO TITULOS, PARRAFOS, IMAGENES Y ENLACES PARA 
QUE TODO ESTE ORDENADO EN SU LUGAR

CSS: (CASCADING STYLE SHEETS): SE DESTACA COMO UN LENGUAJE DE ESTILOS. SEPARA
LA PRESENTACION DE LA ESTRUCTURA, ES EL RESPONSABLE DE LA PRESENTACION Y
ESTILIZACION DE LOS ELEMENTOS EN NUESTRA WEB, YA QUE NOS PERMITE CONTROLAR
COLORES, FUENTES, DISEÑOS Y OTROS ASPECTOS VISUALES. ES COMO VESTIR LA LOS 
ELEMENTOS HTML CON ROPA ELEGANTE.

JS: ES COMO TAL EL UNICO LENGUAJE DE PROGRAMACION DE LOS TRES. ES EL RESPONABLE
DE AGREGAR INTERACTIVIDAD Y DINAMISMO A LAS WEBS, PERMITE LA CREACION DE 
FUNCIONALIDADES COMO ANIMACIONES, VALIDACIONES DE FORMULARIOS Y ACTULIZACIONES
DE CONTENIDO EN TIEMPO REAL.*/

/* CONCEPTOS:
1. HOISTING: SE REFIERE AL PROCESO INTERNO QUE REALIZA EL INTERPRETE DEL LENGUAJE
DE TOMAR TODAS LAS DECLARACIONES DE VARIABLESY FUNCIONES Y LAS ELEVARA 
AL COMIENZO DEL CODIGO ANTES DE EJECUTAR EL PROGRAMA CON EL FIN DE QUE ESTOS 
ELEMENTOS DEL CODIGO ESTEN DISPONIBLES INCLUSO ANTES DE QUE SE DECLAREN 
EXPLICITAMENTE EN EL CODIGO.

2. SCOPE O AMBITO: SE REFIERE AL ESPACIO EN CODIGO DONDE UNA VARIABLE ES VISIBLE
Y ACCESIBLE, EXISTEN 2 TIPOS DE AMBITOS: LOCAL Y GLOBAL, LAS VARIBLES DE SCOPE 
LOCAR SON AQUELLAS QUE SON DECLARADAS DENTRO DE UNA FUNCION O BLOQUE DE CODIGO Y 
SU ALCANCE SE LIMITA A ESA FUNCION O BLOQUE DE CODIGO, POR OTRO LADO LAS VARIABLES
GLOBALES DE DECLARAN FUERA DE FUNCIONES O BLOQUES DE CODIGOS Y PUEDEN SER ACCEDIDAS
DESDE CUALQUIER PARTE DEL CODIGO. 

3. FUNCIONES: LAS FUNCIONES SON ELEMENTOS DE LOS LENGUAJES DE PROGRAMACION QUE NOS
PERMITEN ENCAPSULAR BLOQUES DE CODIGO CON EL FIN DE REUTILIZARLOS Y EJECUTARLOS, 
ESTOS PUEDEN SER USADOS PARA REALIZAR TAREAS ESPECIFICAS DESDE TAREAS SIMPLES HASTA
LA MANIPULACION COMPLEJA DE DATOS.

-TIPOS DE FUNCIONES: EXISTEN VARIOS TIPOS DE FUNCIONES PERO DESTACAN 2 EN PARTICULAR
    1. FUNCION ANONIMA: ES AQUELLA QUE ESTA DEFINIDA SIN UN NOMBRE LOCAL
    2. FUNCION FLECHA: DEFINICION CONCISA DE FUNCIONES CORTAS */


//DOM (DOCUMENT OBJECT MODEL): ES EL MODELO QUE NOS BRINDA EL NAVEGADOR PARA INTERACTUAR CON CADA ELEMENTO DE NUESTRA PAGINA (HTML)
//EN JS EXISTEN MUCHOS METODOS QUE NOS VAN A PERMITIR OBTENER INFORMACION DE NUESTROS ELEMENTOS HTML


//FUNCION: "document": Es la funcuion que nos permite 'llamar' a nuestra pagina.
//METODO: querySelector: Es el metodo que nos permite obtener un elemente de nuestra pagina.

/*let = titulo = document.querySelector('h1');
let = parrafo = document.querySelector('p');

titulo.innerHTML = 'Juego de numero secreto'
parrafo.innerHTML = 'Indica un numero del 1 al 10'

console.log(titulo); 
console.log(parrafo); */

// funciones: Bloques de codigo que se encargan de realizar un proceso en especifico.
/* Sintaxis para creacr una funcion:
palabra reservada "function" - nombreDeLaFuncion - () "parametros" - {} "cuerpo"
*/
// Sintaxis para llamar una funcion: nombreFuncion ();

// EJERCICIO ADIVINA EL NUMERO CON LOGICA Y MANEJO DEL DOM CON JS

//VARIABLES PARA EL JUEGO
let numeroDeIntentos;
let numeroDeUsuario;
let numeroSecreto;
let numeroMaximo = 5;
let numerosSecretos = [];

//Crear una funcion dinamica que nos permita cambiar un elemento su contenido cada vez que sea llamada 

function asignarTextoElemento(elemento, texto) {
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto
    return;
}

//Crear una funcion para generar nuestro numero secreto.

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(numerosSecretos);

    if (numerosSecretos.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles')
    } else {
        if (numerosSecretos.includes(numeroGenerado)) {
            //RECURSIVIDAD: SE REFIERE AL PROCESO CUANDO UNA FUNCION ES LLAMADA DENTRO DE SI MISMA.
            return generarNumeroSecreto();
        } else {
            numerosSecretos.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}



//CON ESTA FUNCION LO QUE QUEREMOS ES OBTENER EL VALOR INGRESADO POR EL USUARIO EN EL INPUT AL MOMENTO
//QUE EL USUARIO REALICE EL EVENTO CLICK EN EL BOTON INTENTAR Y EVALUAR SI DICHO VALOR ES EL NUMERO CORRECTO

function verificarIntento() {
    numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    //console.log(numeroSecreto);
    if (numeroDeUsuario == numeroSecreto) {
        asignarTextoElemento('p', `Felicidades has adivinado el numero en ${numeroDeIntentos} ${numeroDeIntentos == 1 ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else if (numeroDeUsuario > numeroSecreto) {
        asignarTextoElemento('p', 'El numero ingresado es mayor');
        numeroDeIntentos++;
    } else {
        asignarTextoElemento('p', 'El numero ingresado es menor');
        numeroDeIntentos++;
    }

    limpiarCaja();
}


// MEJORAMOS DE FORMA SIMPLE LA EXPERIENCIA DEL USUARIO LIMPIANDO EL NUMERO ESCRITO EN EL INPUT
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}


function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego de numero secreto');
    asignarTextoElemento('p', `Indica un numero del 1 al ${numeroMaximo}`);
    numeroDeIntentos = 1;
    numeroSecreto = generarNumeroSecreto();
    document.querySelector('#reiniciar').setAttribute('disabled', true);

}


function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
}

condicionesIniciales();



//ACTIVIDAD DE APRENDIZAJE: FUNCIONES

/* 1.Crear una función que muestre "¡Hola, mundo!" en la consola.

function saludarMundo () {
    console.log('Hola Mundo');
}

saludarMundo(); */

/* 2. Crear una función que reciba un nombre como parámetro y muestre "¡Hola, [nombre]!" en la consola.

function saludar(nombre) {
    console.log(`Hola, ${nombre}`);
}

saludar('Angel'); */

/* 3. Crear una función que reciba un número como parámetro y devuelva el doble de ese número.

function duplicarNumero (numero){
    return numero * 2
}

console.log(duplicarNumero(29));*/

/* 4. Crear una función que reciba tres números como parámetros y devuelva su promedio.
 
function promedio (numero1, numero2, numero3){
    let suma = numero1 + numero2 + numero3;
    return suma / 3;
}

console.log(promedio(19, 29, 42)); */

/* 5. Crear una función que reciba dos números como parámetros y devuelva el mayor de ellos.

function getNumeroMayor (numero1, numero2){
    if (numero1 == numero2) {
        return console.log('Los numeros ingresados son iguales');
    } else if (numero1 > numero2) {
        return console.log(numero1);
    } else {
        return console.log(numero2);
    }
}

getNumeroMayor(8, 8); */

/*  6. Crear una función que reciba un número como parámetro y devuelva el resultado de multiplicar ese número por sí mismo.

function potencia2 (numero) {
    return numero * numero;
}


console.log (potencia2(6)); */


//ACTIVIDAD DE APRENDIZAJE 2: FUNCIONES

//1. Crea una función que calcule el índice de masa corporal (IMC) de una persona a partir de su altura en metros y peso en kilogramos, que se recibirán como parámetros.
// INFORMACION PREVIA A CONOCER: FORMULA DE INDICE DE MASA CORPORAL: PESO (KG) / ALTURA AL CUADRADO (METROS)

/*function calcularIndiceDeMasaCorporal(altura, peso) {
    let indiceDeMasaCorporal = peso / (altura * altura);
    return indiceDeMasaCorporal
}

console.log(calcularIndiceDeMasaCorporal(1.72, 60));*/

//2. Crea una función que calcule el valor del factorial de un número pasado como parámetro.
// INFORMACION PREVIA A CONOCER: Formula de un numero factorial:

/*function factorialDeUnNumero (numero){
    let resultado = 0;

    if (numero == 0) {
        return console.log(`EL factoria del numero 0 es igual a 1`);
    } else {
        resultado = numero * (numero -1) 
        for (let i = numero -2; i > 0; i--) { 
            resultado = resultado * i 
        }
        return console.log(`El valor factorial del numero ${numero} es igual a ${resultado}`);
        
    }

}

factorialDeUnNumero(7); */

// 3. Crea una función que convierta un valor en dólares, pasado como parámetro, y devuelva el valor equivalente en reales(moneda brasileña,si deseas puedes hacerlo con el valor del dólar en tu país). Para esto, considera la cotización del dólar igual a R$4,80.
// 4.80 $ real = 1 dolar

/*function conversionReales (dolores){
    return dolores * 4.80; 
}

console.log(conversionReales(29)); */

// 4. Crea una función que muestre en pantalla el área y el perímetro de una sala rectangular, utilizando la altura y la anchura que se proporcionarán como parámetros.
// Informacion previa: Area: Base * Altura / Perimetro (Base + Altura) * 2

/*function calcularAreaPerimetroRectangulo(base, altura){
    let area = base * altura;
    let perimetro = (base + altura) * 2
    return console.log(`El area del rectangulo es ${area} cm y el perimetro es ${perimetro} cm`);
    
}

calcularAreaPerimetroRectangulo(10, 5); */

// 5. Crea una función que muestre en pantalla el área y el perímetro de una sala circular, utilizando su radio que se proporcionará como parámetro. Considera Pi = 3,14.
// Informacion previa: area del circulo = pi * r² / perimetro = pi * diametro o pi * r*2 

/*function calcularAreaPerimetroCirculo(radio) {
    const pi = 3.14;
    let area = pi * (radio * radio);
    let perimetro = pi * (radio * 2);
    console.log(`El area de una sala circular de radio ${radio} es igual a ${area} y su perimetro es ${perimetro}`);
    
} 

calcularAreaPerimetroCirculo (5); */

// 6. Crea una función que muestre en pantalla la tabla de multiplicar de un número dado como parámetro.

/*function tableDeMultiplicar(numero) {
    let mensaje;
    for (let i = 1; i <= 10; i++) {
        mensaje = console.log(`${numero} * ${i} = ${numero * i}`);
    }
    return mensaje;
}

tableDeMultiplicar (3); */

/* OTRA POSIBLE RESPUESTA PARA EL CALCULAR EL FACTORIAL DE UN NUMERO 

function calcularFactorial(numero) {
    if (numero === 0 || numero === 1) {
      return 1;
    } else {
        return numero * calcularFactorial(numero - 1);
    }
  }
  // Ejemplo de uso
  let numero = 0;
  let resultado = calcularFactorial(numero);
  console.log(`El factorial de ${numero} es ${resultado}`);
  
  */


//ARREGLOS (LISTAS - ARRAYS): SON UN TIPO DE DATO QUE NOS PERMITE ALMACENAR MAS DE 1 DADO, E INCLUSO EN JS MAS DE 1 TIPO DE DATO
/*METODOS: LOS ARRYAS CUENTAN CON MULTIPLES METODOS UTILES PARA SU MANIPULACION:
1. .push(elemento); NOS PERMITE INGRESAR UN ELEMENTO AL FINAL DE ARRAY, NOS PIDE COMO PARAMETRO EL ELEMENTO A INGRESAR
2. .length; NOS RETORNA LA CANTIDAD DE ELEMENTOS EN NUESTRO 
3. .includes(); NOS RETORNA UN VALOR BOLEANO QUE NOS INDICA SI UN ELEMENTO SE ENCUENTRA O NO EN NUESTRO ARRAY. SI ESTA: TRUE SI NO FALSE
4. .pop(); NOS PERMITE ELIMINAR EL ULTIMO ELEMENTO DE UN ARRAY
5. indexOf(); NOS RETORNA EL INDICE O POSICION DE UN ELEMENTO DENTRO DE UN ARRAY, RECIBE COMO PARAMETRO EL ELEMENTO A BUSCAR
*/
//SINTAXIS: let nombreDeLaLista [];

//ACTIVIDAD DE APRENDIZAJE 3: LISTAS / ARRAYS

// 1. Crea una lista vacía llamada "listaGenerica".

let listaGenerica = [];


// 2. Crea una lista de lenguajes de programación llamada "lenguagesDeProgramacion con los siguientes elementos: 'JavaScript', 'C', 'C++', 'Kotlin' y 'Python'.

let lenguajesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

// 3. Agrega a la lista "lenguagesDeProgramacion los siguientes elementos: 'Java', 'Ruby' y 'GoLang'.

lenguajesDeProgramacion.push('Java', 'Ruby', 'GoLang');

// 4. Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion.

function verLenguajes() {
    for (i = 0; i < lenguajesDeProgramacion.length; i++){
        console.log(lenguajesDeProgramacion[i]);
    }
}

verLenguajes();

// 5. Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion en orden inverso.

function verLenguajesReves() {
    //return console.log(lenguajesDeProgramacion.reverse());
    for (let i = lenguajesDeProgramacion.length - 1; i >=0; i--) {
        console.log(lenguajesDeProgramacion[i]); 
        
    }
}

verLenguajesReves();

// 6. Crea una función que calcule el promedio de los elementos en una lista de números.

let numeros = [0, 200, 20, 19, 0, 100, 18, -1, 24, 1];

function promedio() {
    let sumaTotal = 0;
    for (let index = 0; index < numeros.length; index++) {
        // sumaTotal += numeros[index]
        let numero = numeros[index];
        sumaTotal = sumaTotal + numero
    }
    return sumaTotal / numeros.length;
}

console.log(promedio());

// 7. Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.

function numeroMayorMenor() {
    let numeroMayor = 0;
    let numeroMenor = 0;

    for (let index = 0; index < numeros.length; index++) {
        elemento = numeros[index];
        
        if (numeroMayor <= elemento) {
            numeroMayor = elemento;
        } 

        if (numeroMenor >= elemento) {
            numeroMenor = elemento
        }
        
        
    }
    return console.log(`El numero mayor de la lista es: ${numeroMayor} y el numero menor es: ${numeroMenor}`);

}
numeroMayorMenor();

/* OTRA POSIBLE RESPUESTA 
function encontrarMayorMenor(lista) {
  let mayor = lista[0];
  let menor = lista[0];

  for (let i = 1; i < lista.length; i++) {
    if (lista[i] > mayor) {
      mayor = lista[i];
    }
    if (lista[i] < menor) {
      menor = lista[i];
    }
  }

  console.log('Mayor:', mayor);
  console.log('Menor:', menor);
}

let numeros = [15, 8, 25, 5, 12];
encontrarMayorMenor(numeros);*/

// 8. Crea una función que devuelva la suma de todos los elementos en una lista.

function sumarLista () {
    let sumaTotal = 0;

    for (let index = 0; index < numeros.length; index++){
        // sumaTotal += numeros[index];
        sumaTotal = sumaTotal + numeros[index];
    }

    return sumaTotal
}

console.log(sumarLista());

// 9. Crea una función que devuelva la posición en la lista donde se encuentra un elemento pasado como parámetro, o -1 si no existe en la lista.

function encontrarPosicion (lista, elemento){
    for (index = 0; index < lista.length; index++){
        if (lista[index] == elemento) {
            return index;
        }
    }
    return -1;
}

console.log(encontrarPosicion(numeros, 1));

// 10. Crea una función que reciba dos listas de números del mismo tamaño y devuelva una nueva lista con la suma de los elementos uno a uno.

let lista1 = [11, 24, 45, 23, 19];
let lista2 = [18, 90, 207, 12, 82];
let listaDeSuma = [];

function sumaDeListas (){
    for (let index = 0; index < lista1.length; index++) {
        suma = lista1[index] + lista2[index];
        listaDeSuma [index] = suma;
    }
    return listaDeSuma;
}

console.log(sumaDeListas());

// 11. Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada número.
let listaAlCuadrado = [];

function listaPorLista () {
    for (index = 0; index < lista1.length; index++){
        listaAlCuadrado[index] = lista1[index] * lista1[index];
    }
    return listaAlCuadrado;
}

// EJEMPLO DE RESPUESTA CON EL METODO .map: 
/*function cuadradoLista(lista) {
    return lista.map(num => num ** 2);
}

const lista = [2, 3, 4];
const resultado = cuadradoLista(lista);
console.log(resultado); */  


console.log(listaPorLista());

