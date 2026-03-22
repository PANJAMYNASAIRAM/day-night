document.addEventListener("DOMContentLoaded", function () {


let bgContainer = document.getElementById("bgContainer");
let heading = document.getElementById("heading");
let themeUserInput = document.getElementById("themeUserInput");


window.change = function() {
    let val = themeUserInput.value.toLowerCase().trim();

    if (val === "") {
        alert("Enter the proper theme");
        return;
    }

    if (val === "dark") {
        bgContainer.classList.remove("dark-container");
        bgContainer.classList.add("light-container");
        heading.style.color = "black";
    } else if (val === "light") {
        bgContainer.classList.remove("light-container");
        bgContainer.classList.add("dark-container");
        heading.style.color = "white";
    }
};

themeUserInput.addEventListener("keyup", change);
}); 