// // Seleccionar elementos

// //Con querySelector puedo solicitar etiquetas o clases, de esta forma nos va traer la primera etiqueta o clase que encuentre en el DOM, solo retorno 0 o 1 elemento.

// // si realizo la solicitud y el elemento no existe, el navegador me devuelve un null


// // Con querySelectorALl me trae todas las etiquetas o clases que encuentre en el DOM

// // const heading = document.querySelector('.no-margin');

// // const heading = document.querySelector ('.header_texto h2');
// // const heading = document.querySelector ('.header_texto p');

// // console.log(heading);

// // heading.textContent = 'New-heading';

// //===============================================================================


// // Agregar una clase

// // heading.classList.add('new-class')

// // Remover una clase

// // heading.classList.remove('no-margin');

// //================================================================================
// // Si realizo indexacion me trae el ultimo elemento

// const link = document.querySelectorAll('.navegacion a')

// console.log(link[0,1,2]);


//     link[1].textContent = ('New text of the link')
//     link[1].href = ('https://lenguajehtml.com/');

//     link[1].classList.add('new-class-2');

//     link[1].classList.remove('navegacion_enlace');


// //==============================================================================

// //seleccion de elementos por ID 

// // getELementBYID es muy especifico y depende de lso IDS unicos del DOM. Esto puede limitar la flexibilidad y escabilidad del codigo, No se recomienda su uso para mantener un codigo mas limpio y sostenible.

// // const link2 = document.getElementById('id-cursos');

// // console.log(link2);


// //================================================================================

// //Generar html desde JS

// // se crea el elemento

// const newLink = document.createElement('a');

// // A este elemento se le agrega un contenido

// newLink.textContent = ('A New Link')


// // Se agrega una clase

// newLink.classList.add('navegacion_enlace');

// // se agrega al documento

// const navigation = document.querySelector(".navegacion_enlace");
// navigation.appendChild(newLink);


// console.log(newLink);


// eventos

// console.log(1);

// // Seleccionar elementos

// //Con querySelector puedo solicitar etiquetas o clases, de esta forma nos va traer la primera etiqueta o clase que encuentre en el DOM, solo retorno 0 o 1 elemento.

// // si realizo la solicitud y el elemento no existe, el navegador me devuelve un null


// // Con querySelectorALl me trae todas las etiquetas o clases que encuentre en el DOM

// // const heading = document.querySelector('.no-margin');

// // const heading = document.querySelector ('.header_texto h2');
// // const heading = document.querySelector ('.header_texto p');

// // console.log(heading);

// // heading.textContent = 'New-heading';

// //===============================================================================


// // Agregar una clase

// // heading.classList.add('new-class')

// // Remover una clase

// // heading.classList.remove('no-margin');

// //================================================================================
// // Si realizo indexacion me trae el ultimo elemento

// const link = document.querySelectorAll('.navegacion a')

// console.log(link[0,1,2]);


//     link[1].textContent = ('New text of the link')
//     link[1].href = ('https://lenguajehtml.com/');

//     link[1].classList.add('new-class-2');

//     link[1].classList.remove('navegacion_enlace');


// //==============================================================================

// //seleccion de elementos por ID 

// // getELementBYID es muy especifico y depende de lso IDS unicos del DOM. Esto puede limitar la flexibilidad y escabilidad del codigo, No se recomienda su uso para mantener un codigo mas limpio y sostenible.

// // const link2 = document.getElementById('id-cursos');

// // console.log(link2);


// //================================================================================

// //Generar html desde JS

// // se crea el elemento

// const newLink = document.createElement('a');

// // A este elemento se le agrega un contenido

// newLink.textContent = ('A New Link')


// // Se agrega una clase

// newLink.classList.add('navegacion_enlace');

// // se agrega al documento

// const navigation = document.querySelector(".navegacion_enlace");
// navigation.appendChild(newLink);


// console.log(newLink);


// eventos

// // usar el evento load 

// console.log(' Yosoy DOM,1');

// window.addEventListener('load', function(){
//     console.log(2);
//     console.log('ya se cargo window')
// })

// // otra formade hacer lo mismo 

// window.onload = function (){

//     console.log(3);
//     console.log('ya se cargo window 3');
// }

// // Evento va ecidenciar cuando se carga el documento 

// document.addEventListener('DOMContentLoaded',function(){

//     console.log(4);
//     console.log('Se carga el documento ');
// })

// console.log('yo soy parte del DOM, 5')


// document.querySelector('.btn-print').addEventListener('click', pressBtn);

// function pressBtn () {

//     console.log( 'esta es una funcion externa');
//     add = 3 * 8;
//     console.log(add);

//     // window.print();
// }


// Evento scroll

// window.onscroll = function(){

//     console.log('Estoy haciendo scroll...');
    

// }

//================================================================================

// Seleccionar elementos y asociar ecentos

// const sendBtn = document.querySelector("button");

// sendBtn.addEventListener('submit', function(e){
//     e.preventDefault();
//     console.log(e);
//     console.log("")
    
// })

//  const sendBtn = document.querySelector(".button--primario");

//  if (sendBtn){
//     sendBtn.addEventListener('click', function(e){

//         e.preventDefault();
//         console.log("Formulario enciado sin recarga");
//         console.log('Enviando formulario..');
        
//     })
//  }else{
//     console.log("El boton No existe en el DOM");
//  }



// Create table S
// (S# CHAR(5)	NOT NULL,
//  SNOMBRE	CHAR(20)	NOT NULL,
//  SITUACION SMALLINT	NOT NULL,
//  CIUDAD CHAR(15)	NOT NUNLL,
// PRIMARY KEY (S#) );

// ========================================================================

// const titulo = document.querySelector(".titulo");
// const boton = document.querySelector(".cambiar");

// boton.addEventListener("click", function(){

//     titulo.textContent = "Titulo cambiado con JavaScript";

// });

// ==========================================================================

// const boton = document.querySelector(".agregar");
// const lista = document.querySelector(".lista");

// boton.addEventListener("click", function(){

//     const nuevo = document.createElement("p");

//     nuevo.textContent = "Nuevo elemento agregado";

//     lista.appendChild(nuevo);

// });