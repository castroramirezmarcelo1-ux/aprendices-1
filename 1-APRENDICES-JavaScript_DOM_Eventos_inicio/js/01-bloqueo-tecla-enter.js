



document.querySelector(".contact-form").addEventListener("keydown", function(e) {
    if (e.key === "Tab"){
        e.preventDefault();
        console.log("Tab bloqueado");
    }else{
        console.log("No estoy bloqueado");
    }
});