const appendContainer = document.querySelector("#article");
const cartQuantity = document.getElementById("cartQuantity");
const emptyCart = document.querySelector("#container #wrapper #orderProdcuts > summary article");
const fillCart = document.querySelector("#orderProdcuts > summary > aside");
const fillCartDiv = document.querySelector("#orderProdcuts > summary > aside > div");
const totalOrder = document.getElementById("totalOrder");
const confirmBtn = document.getElementById("confirmBtn");
const orderConfirmContainer = document.getElementById("orderConfirmContainer");
const confirmDiv = document.querySelector("#orderConfirmContainer > section > div")
const startNewOrder = document.querySelector("#orderConfirmContainer > section > button");
let count = 0;
let counter = 1;
let cart = [];
let tot = 0;
async function Allprodcuts() {
    const response = await fetch("data.json");
    const data = await response.json();

    for(let i = 0; i < data.length; i++){
        const aside = document.createElement("aside");

        const prodcutImage = document.createElement("img");
        prodcutImage.src = data[i].image.desktop;

        const productDiv = document.createElement("div");

        const btn = document.createElement("button");
        btn.innerHTML = "Add To Cart";
        const btnImg = document.createElement("img");
        btnImg.src = "assets/images/icon-add-to-cart.svg";

        const name = document.createElement("p");
        name.innerHTML = data[i].category;

        const names = document.createElement("h4");
        names.innerHTML = data[i].name;

        const productPrice = document.createElement("li");
        productPrice.innerHTML = "$" + data[i].price;
        let productPrice2 = data[i].price;;

        btn.appendChild(btnImg);
        const controlQuantityContainer = document.createElement("div");
        controlQuantityContainer.id = "controlQuantityContainer";
        
        appendContainer.appendChild(aside);
        productDiv.append(btn, controlQuantityContainer, name, names, productPrice);
        aside.append(prodcutImage, productDiv);
        btn.onclick = function(){
            controlQuantityContainer.style.display = "flex";
            count++;
            cartQuantity.textContent = `Your Cart(${count})`;
            if(count > 0){
                fillCart.style.display = "block";
                emptyCart.style.display = "none";
            }
            const controlQuantityDecrease = document.createElement("img");
            controlQuantityDecrease.onclick = function(){
                if(counter > 1){
                    counter--;
                    controlQuantity.textContent = `${counter}`;
                    cartSpan.innerHTML = counter + "x";
                    cartPrice.innerHTML = "$" + counter * productPrice2;
                    confirmSpan.innerHTML = cartSpan.innerHTML;
                    confirmLi.innerHTML = cartPrice.innerHTML;
                }
                
            }
            controlQuantityDecrease.src = "assets/images/icon-decrement-quantity.svg";
            const controlQuantity = document.createElement("span");
            controlQuantity.innerHTML = "1";
            const controlQuantityIncrease = document.createElement("img");
            controlQuantityIncrease.onclick = function(){
                counter++;
                controlQuantity.textContent = `${counter}`;
                cartSpan.innerHTML = counter + "x";
                cartPrice.innerHTML = "$" + counter * productPrice2;
                confirmSpan.innerHTML = cartSpan.innerHTML;
                confirmLi.innerHTML = cartPrice.innerHTML;
            }   
            controlQuantityIncrease.src = "assets/images/icon-increment-quantity.svg";
            controlQuantityContainer.append(controlQuantityDecrease, controlQuantity, controlQuantityIncrease);
            const cartsection = document.createElement("section");
            const cartName = document.createElement("h4");
            cartName.innerHTML = name.innerHTML;
            const cartImage = document.createElement("img");
            cartImage.src = "assets/images/icon-remove-item.svg";
            cartImage.onclick = function(){
                controlQuantityContainer.style.display = "none";
                cartsection.style.display = "none";
                count--;
                cartQuantity.textContent = `Your Cart(${count})`;
                if(count === 0){
                    fillCart.style.display = "none";
                    emptyCart.style.display = "flex";
                }
            }
            const cartSpan = document.createElement("span");
            cartSpan.innerHTML = "1x";
            cartSpan.id = "quantity";
            const cartLabel = document.createElement("label");
            cartLabel.innerHTML = "@" + productPrice.innerHTML;
            cartLabel.id = "price";
            const cartPrice = document.createElement("span");
            cartPrice.innerHTML = "$" + productPrice2;
            cartsection.append(cartName, cartImage, cartSpan, cartLabel, cartPrice);
            fillCartDiv.appendChild(cartsection);
            cart.push(productPrice2);
            // let caertArry = cart.length;

            const confirmAside = document.createElement("aside");
            const confirmImg = document.createElement("img");
            confirmImg.src = data[i].image.desktop;
            const confirmNav = document.createElement("nav");
            const confirmLi = document.createElement("li");
            confirmLi.innerHTML = cartPrice.innerHTML;
            const confirmH2 = document.createElement("h2");
            confirmH2.innerHTML = data[i].name;
            const confirmSpan = document.createElement("span");
            confirmSpan.innerHTML = cartSpan.innerHTML;
            const confirmLabel = document.createElement("lable");
            confirmLabel.innerHTML = cartLabel.innerHTML;
            confirmNav.append(confirmLi, confirmH2, confirmSpan, confirmLabel)
            confirmAside.append(confirmImg, confirmNav);
            confirmDiv.appendChild(confirmAside);

            confirmBtn.onclick = function(){
                orderConfirmContainer.style.display = "flex";
            }
        }

        
    }
}
Allprodcuts();

startNewOrder.onclick = function(){
    orderConfirmContainer.style.display = "none";
    document.querySelector("form").submit();
}