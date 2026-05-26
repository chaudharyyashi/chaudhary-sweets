// Dataset of menu items with prices and Unsplash placeholders
const sweetsMenu = [
    { name: "Rasgulla", price: "220/kg", img: "Rasgulla.jpg"},
    { name: "Kaju Katli", price: "900/kg", img: "kajukatli.jpg"},
    { name: "Sponge rasgulla", price: "300/kg", img: "sponge rangulla.jpg" },
    { name: "Pista Barfi", price: "800/kg", img: "pistabarfi.jpg" },
    { name: "Badam Barfi", price: "900/kg", img:"badam barfi.jpg" },
    { name: "Barfi", price: "400/kg", img: "barfi.jpg" },
    { name: "Besan Laddoo", price: "300/kg", img: "besan ladoo.jpg" },
    { name: "Boondi Laddoo", price: "200/kg", img: "boondi ladoo.jpg"},
    { name: "Sesame Seeds Laddoo", price: "500/kg", img: "seasameseeds ladoo.jpg" },
    { name: "Gulab Jamun", price: "240/kg", img: "gulab-jamun.jpg" },
    { name: "Ghewar", price: "350/kg", img: "ghewar.jpg" },
    { name: "Soanpapdi", price: "300/kg", img: "soan papdi.jpg" },
    { name: "Peda", price: "500/kg", img: "peda.jpg" },
    { name: "Milk Cake", price: "450/kg", img: "milkcake.jpg" }
];

const menuGrid = document.getElementById('menuGrid');
const searchInput = document.getElementById('menuSearch');

// Target WhatsApp API Configuration
const WHATSAPP_NUMBER = "+919027769500";

// Function to render menu cards
function renderMenu(items) {
    menuGrid.innerHTML = ''; // Clear existing cards
    
    if(items.length === 0) {
        menuGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; font-weight: 500; color: #4A2C2C;">No sweets matched your search. Try looking for something else!</p>`;
        return;
    }

    items.forEach(sweet => {
        // Construct the custom API link for direct checkout
        const encodedText = encodeURIComponent(`Hello Chaudhary Sweets, I would like to order ${sweet.name} (Price: ₹${sweet.price}).`);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodedText}`;

        const card = document.createElement('div');
        card.className = 'sweet-card';
        card.innerHTML = `
            <img class="sweet-img" src="${sweet.img}" alt="${sweet.name}">
            <div class="sweet-info">
                <h3>${sweet.name}</h3>
                <p class="sweet-price">₹${sweet.price}</p>
                <a href="${whatsappUrl}" target="_blank" class="order-btn">
                    <i class="fab fa-whatsapp"></i> Order Now
                </a>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// Live Search Filter Implementation
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    const filteredItems = sweetsMenu.filter(sweet => 
        sweet.name.toLowerCase().includes(searchTerm)
    );
    renderMenu(filteredItems);
});

// Initial Render on Page Load
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(sweetsMenu);
});