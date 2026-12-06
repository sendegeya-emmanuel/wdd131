javascript
// Product Array
const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

// Populate Product Select Options on form.html
const productSelect = document.getElementById("productName");
if (productSelect) {
    products.forEach((product) => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = product.name;
        productSelect.appendChild(option);
    });
}

// Track and Display Review Counter on review.html
const counterDisplay = document.getElementById("reviewCounter");
if (counterDisplay) {
    let reviewCount = Number(localStorage.getItem("numReviews-ls")) || 0;
    reviewCount += 1;
    localStorage.setItem("numReviews-ls", reviewCount);
    counterDisplay.textContent = reviewCount;
}

// Populate Common Footer Year & Last Modified
const yearSpan = document.getElementById("currentyear");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

const lastModP = document.getElementById("lastModified");
if (lastModP) {
    lastModP.textContent = `Last Modification: ${document.lastModified}`;
}