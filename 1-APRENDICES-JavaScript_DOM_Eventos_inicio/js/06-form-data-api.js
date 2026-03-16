// Enviando un formulario con FormData API



const contactForm = document.querySelector(".contact-form");
const footer = document.querySelector(".footer");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    const data = new FormData(contactForm);
    const contactData = Object.fromEntries(data.entries());

    // console.log("El nombre del usuario es", contactData.userName);
    // console.log("El gmail del usuario es", contactData.userEmail);
    // console.log("El telefono del usuario es", contactData.userPhone);
    // console.log("El mensaje del usuario es", contactData.userMessage);

    const { userName, userEmail, userPhone, userMessage } = contactData;

    console.log(`Este es el nombre del usuario ${userName}`);
    console.log(`Este es el gmail del usuario ${userEmail}`);
    console.log(`Este es el telefono del usuario ${userPhone}`);
    console.log(`Este es el mensaje del usuario ${userMessage}`);

    const result = document.createElement('P');

    result.classList.add('result');
    result.textContent = `Hola ${userName}, tu correo electrónico es ${userEmail} y tu número de teléfono es: ${userPhone}, el mensaje que nos dejaste es ${userMessage}`

    // Inserciòn de datos antes de un elemento
    document.body.insertBefore(result, footer);
    
    // Inserciòn de datos despues de un elemento
    footer.insertAdjacentElement("afterend", result);

    // =======================================================

    // Validación básica

    if (userName === '' || userEmail === '' || userPhone === '' || userMessage === '') {
       
        showAlert('Todos los datos son obligatorios', 'error')
        return; //Detiene la ejecución si hay un campo vacio
        
    } else {
       
            showAlert('Los datos estan correctos', 'correct')
    }

    // function showError(message) {
    //     // Creación de la etiqueta P
    //     const error = document.createElement('P');
    //     // Se agrega un contenido
    //     error.textContent = message;
    //     // Se agrega una clase
    //     error.classList.add('error');

    //     // Agregar la clase después del formulario
    //     contactForm.appendChild(error);

    //     // Transcurrido un tiempo de 1500 milisegundos se remueve la clase

    //     setTimeout(() => {
    //         error.remove();
    //     }, 1500);
    
    // }
        
    //     function showdAlert(message) {
    //     // Creación de la etiqueta P
    //     const goodData = document.createElement('P');
    //     // Se agrega un contenido
    //     goodData.textContent = message;
    //     // Se agrega una clase
    //     goodData.classList.add('goodData');

    //     // Agregar la clase después del formulario
    //     contactForm.appendChild(goodData);

    //     // Transcurrido un tiempo de 1500 milisegundos se remueve la clase

    //     setTimeout(() => {
    //         goodData.remove();
    //     }, 1500);

    // }

})

// ===============================================================================

function showAlert(message, type) {
        // Creación de la etiqueta P
        const alertBox = document.createElement('P');
        // Se agrega un contenido
        alertBox.textContent = message;
        // Se agrega una clase
        alertBox.classList.add(type);

        // Agregar la clase después del formulario
        contactForm.appendChild(alertBox);

        // Transcurrido un tiempo de 1500 milisegundos se remueve la clase

        setTimeout(() => {
            alertBox.remove();

            if (type === 'correct'){
                contactForm.reset(); 
            }

        }, 1500);

    }



