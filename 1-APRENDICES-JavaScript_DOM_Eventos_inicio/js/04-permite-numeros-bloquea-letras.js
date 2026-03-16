

const tel = document.querySelector(".contact-form__field--user-phone");

tel.addEventListener("keydown", function(e){

    // Permitir teclas de control, backspace, tab, enter, etc.

    if(

        e.key === "Backspace" ||
        e.key === "Enter" ||
        e.key === "Tab" ||
        e.key === "ArrowLeft" || 
        e.key === "ArrowRight" 
    ){
        return;
    }

// Bloquear cualquier tecla que no sea número

if(e.key <"0" || e.key > "9") {
    e.preventDefault();
    console.log("Solo se permiten números");
    }
})
