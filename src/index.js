import "./style.css";
import { content, createHome } from "./home.js";
import { createMenu } from "./menu.js";
import { createContact } from "./contact.js";

createHome();

const btnHome = document.getElementById("home");
btnHome.addEventListener('click', () => {
    content.innerText = "";
    createHome();
});

const btnMenu = document.getElementById("menu");
btnMenu.addEventListener('click', () => {
    content.innerText = "";
    createMenu();
});

const btnContact = document.getElementById("contact");
btnContact.addEventListener('click', () => {
    content.innerText = "";
    createContact();
});

console.log("Prueba")