import { content } from "./home";

function createContact(){
    const contactDiv = document.createElement("div");
    contactDiv.id = "contact-container";
    content.appendChild(contactDiv);

    const contentContact = document.createElement("div");
    contentContact.id = "contact-content";
    contactDiv.appendChild(contentContact);

    const text = document.createElement("h1");
    text.innerText =  `Well, there is not really contact information, but thank you for visiting us!`;
    contentContact.appendChild(text);
}

export {createContact};