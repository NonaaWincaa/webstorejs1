export function ProductList(products, onAdd) {

const container = document.getElementById("product-list");

container.innerHTML = "";

products.map((product) => {

const card = document.createElement("div");

card.className = "product-card";

const discount = Math.floor(Math.random() * 20) + 5;

card.innerHTML = `
<div class="card-image">
<img src="${product.image}" alt="${product.title}">
</div>

<div class="card-content">

<span class="badge">
Up to ${discount}% off
</span>

<h3 class="card-title">
${product.title}
</h3>

<div class="rating-row">
<div class="stars">★★★★★</div>
<span>${product.rating.rate}</span>
<span>(${product.rating.count})</span>
</div>

<ul class="features-list">
<li class="feature">Fast Delivery</li>
</ul>

<div class="card-footer">

<span class="price">
$${product.price}
</span>

<button class="btn-primary add-btn">
Add
</button>

</div>

</div>
`;

card.querySelector(".add-btn")
.addEventListener("click", function () {
onAdd(product);
});

container.appendChild(card);

});
}