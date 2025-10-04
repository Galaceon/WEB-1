var menu = document.querySelector(".menuButton");
var navegation = document.querySelector(".littleScreen");

menu.addEventListener("click", toggleMenu);

function toggleMenu(){
    navegation.classList.toggle("show");
}

// function toggleMenu(){
//     const menuStyle= navegation.style.display;

//     if(menuStyle == "block"){
//         navegation.classList.toggle("show");
//     }else{
//         navegation.style.display = "block";
//     } 
// }
