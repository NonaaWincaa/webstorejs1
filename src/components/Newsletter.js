export function Newsletter() {

const container = document.createElement("div");

container.className = "newsletter-section";

container.innerHTML = `
<div class="newsletter-content">

<h3>
Subscribe Newsletter
</h3>

<p>
Get latest updates and offers
</p>

<form id="newsletter-form">

<input
type="email"
placeholder="Enter your email"
required
>

<button type="submit" class="btn-primary">
Subscribe
</button>

</form>

</div>
`;

document.getElementById("app")
.appendChild(container);

document.getElementById("newsletter-form")
.addEventListener("submit", function (e) {

e.preventDefault();

alert("Thanks for subscribing!");

});
}