

// const userName = document.querySelector(".contact-form__field--user-name");

// userName.addEventListener("input", function(e){
    
//     console.log(e.target.value);

// });


const userName = document.querySelector(".contact-form__field--user-name");
const userEmail = document.querySelector(".contact-form__field--user-email");
const userPhone = document.querySelector(".contact-form__field--user-phone");
const userMessage = document.querySelector(".contact-form__input--textarea");

// userName.addEventListener("input", function(e){
//     console.log(e.target.value);
// });
// userEmail.addEventListener("input", function(e){
//     console.log(e.target.value);
// });
// userPhone.addEventListener("input", function(e){
//     console.log(e.target.value);
// });
// userMessage.addEventListener("input", function(e){
//     console.log(e.target.value);
// });

userName.addEventListener("input", readText)
userEmail.addEventListener("input", readText)
userPhone.addEventListener("input", readText)
userMessage.addEventListener("input", readText)

function readText(e){
    console.log(e.target.value);
}