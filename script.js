// script.js

const products = [

    {
        id:1,
        name:"Nike Air Max",
        price:120,
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=900&auto=format&fit=crop"
    },

    {
        id:2,
        name:"Adidas Runner",
        price:95,
        image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=900&auto=format&fit=crop"
    },

    {
        id:3,
        name:"Puma Sport",
        price:110,
        image:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=900&auto=format&fit=crop"
    },

    {
        id:4,
        name:"Jordan Retro",
        price:180,
        image:"https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=900&auto=format&fit=crop"
    }

];

const productContainer =
document.getElementById("productContainer");

let cartCount = 0;

products.forEach(product => {

    productContainer.innerHTML += `

    <div class="card">

        <img src="${product.image}">

        <h3>${product.name}</h3>

        <p>$${product.price}</p>

        <button onclick="addToCart()">
            Add To Cart
        </button>

    </div>

    `;

});

function addToCart(){

    cartCount++;

    document.getElementById("cartCount").innerHTML =
    cartCount;

    alert("Product Added To Cart");

}