import { content } from "./home";
import tamal from "./tamal.jpg";
import tacos from "./tacos.jpg";
import shuco from "./shuco.jpg";
import rellenitos from "./rellenitos.jpg";
import horchata from "./horchata.jpg";
import elote from "./elote.jpg";
import chuchito from "./chuchito.jpg";
import canillita from "./canillita.jpg";
import atol from "./atol.jpg";

function createMenu(){
    const menuGrid = document.createElement("div");
    menuGrid.id = "menu-grid";
    content.appendChild(menuGrid);

    const dishes = [
        {img: tamal, title: "Tamal", price: "15"},
        {img: tacos, title: "Tacos", price: "35"},
        {img: shuco, title: "Shuco", price: "10"},
        {img: rellenitos, title: "Rellenito", price: "9"},
        {img: horchata, title: "Horchata", price: "8"},
        {img: chuchito, title: "Chuchito", price: "15"},
        {img: canillita, title: "Canillita de Leche", price: "15"},
        {img: atol, title: "Atol de Elote", price: "10"},
    ];

    dishes.forEach( dish => {
        const newDiv = document.createElement("div");
        newDiv.className = "menu-card";
        menuGrid.appendChild(newDiv);

        const cardImg = document.createElement("div");
        cardImg.className = "card-image";
        cardImg.style.backgroundImage = `url(${dish.img})`;
        cardImg.style.backgroundSize = "cover";
        cardImg.style.backgroundPosition = "center";
        newDiv.appendChild(cardImg);

        const cardTitle = document.createElement("h2");
        cardTitle.className = "card-title";
        cardTitle.innerText = dish.title;
        newDiv.appendChild(cardTitle);

        const cardContent = document.createElement("div");
        cardContent.className = "card-content";
        newDiv.appendChild(cardContent);
        const divPrice = document.createElement("div");
        divPrice.className = "price";
        divPrice.innerText = "Q" + dish.price;
        cardContent.appendChild(divPrice);
        const btnOrder = document.createElement("button");
        btnOrder.className = "btn-order";
        btnOrder.innerText = "Order Now";
        cardContent.appendChild(btnOrder);
    });
}

export {createMenu};