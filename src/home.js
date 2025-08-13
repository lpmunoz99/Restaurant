const content = document.getElementById("content");

function createHome(){
    const homeDiv = document.createElement("div");
    homeDiv.id = "home-container";
    content.appendChild(homeDiv);

    const contentHome = document.createElement("div");
    contentHome.id = "home-content";
    homeDiv.appendChild(contentHome);

    const title = document.createElement("h1");
    title.innerText = "Welcome to our Restaurant!"
    contentHome.appendChild(title);
    const text1 = document.createElement("p");
    text1.innerText =  `Discover the vibrant flavors, rich traditions, and heartfelt hospitality of Guatemalan cuisine. From the comforting aroma of freshly made tortillas to the bold spices of tamales and the sweetness of traditional desserts, every dish tells a story passed down through generations.`;
    contentHome.appendChild(text1);
    const text2 = document.createElement("p");
    text2.innerText =  `Here, every plate is a celebration of the culture, a colorful blend of Mayan heritage, Spanish influence, and local passion. Pull up a chair, savor each bite, and let Guatemala’s warmth welcome you home. 🇬🇹`;
    contentHome.appendChild(text2);
}



export {content, createHome};