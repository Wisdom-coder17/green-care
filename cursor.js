
const cursor = document.querySelector(".liquid-cursor");

let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;


/* GET MOUSE POSITION */

document.addEventListener("mousemove", function(event) {

    mouseX = event.clientX;
    mouseY = event.clientY;

});


/* SMOOTH MOVEMENT */

function animateCursor() {

    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;

    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();


/* HOVER EFFECT */

const hoverElements = document.querySelectorAll(
    "a, button, input, .category-card"
);

hoverElements.forEach(function(element) {

    element.addEventListener("mouseenter", function() {
        document.body.classList.add("cursor-hover");
    });

    element.addEventListener("mouseleave", function() {
        document.body.classList.remove("cursor-hover");
    });

});


/* CLICK EFFECT */

document.addEventListener("mousedown", function() {

    document.body.classList.add("cursor-click");

});

document.addEventListener("mouseup", function() {

    document.body.classList.remove("cursor-click");

});
