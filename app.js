const MENU_DATA = [
    { name: "Carpaccio de Wagyu", price: 32, cat: "entrantes", desc: "Láminas finas con trufa negra y parmesano de 36 meses.", img: "https://images.unsplash.com/photo-1546241072-48010ad28c2c?w=600" },
    { name: "Vieiras al Grill", price: 28, cat: "entrantes", desc: "Con espuma de coliflor y crujiente de jamón ibérico.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600" },
    { name: "Solomillo de Autor", price: 45, cat: "principales", desc: "Reducción de vino tinto y puré de patata ahumado.", img: "https://images.unsplash.com/photo-1558030006-450675393462?w=600" },
    { name: "Bacalao Skrei", price: 38, cat: "principales", desc: "Con pil-pil de cítricos y espárragos trigueros.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600" },
    { name: "Esfera de Chocolate", price: 16, cat: "postres", desc: "Rellena de mousse de avellana y oro comestible.", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600" },
    { name: "Tarta Tatin Revisitada", price: 14, cat: "postres", desc: "Manzana caramelizada con helado de vainilla Bourbon.", img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600" }
];

// --- CONFIGURACIÓN DE WHATSAPP ---
const WHATSAPP_NUMBER = "529613633099"; 

document.addEventListener('DOMContentLoaded', () => {
    renderMenu('entrantes');
    setupFilters();
    setupWhatsAppReserva();
});

function setupFilters() {
    const chips = document.querySelectorAll('.filter-chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            renderMenu(chip.dataset.cat);
        });
    });
}

function renderMenu(category) {
    const grid = document.getElementById('menu-grid');
    const filtered = MENU_DATA.filter(item => item.cat === category);
    grid.innerHTML = filtered.map(item => `
        <div class="menu-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="item-info">
                <div class="flex justify-between items-center mb-1">
                    <h3 class="text-lg font-semibold">${item.name}</h3>
                    <span style="color:#d4af37">$${item.price}</span>
                </div>
                <p style="color:#86868b; font-size:13px;">${item.desc}</p>
            </div>
        </div>
    `).join('');
}

function setupWhatsAppReserva() {
    const form = document.getElementById('reserva-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener valores
        const name = document.getElementById('res-name').value;
        const date = document.getElementById('res-date').value;
        const guests = document.getElementById('res-guests').value;
        
        // Crear el mensaje (Codificado para URL)
        const text = `¡Hola! L'Essence. Me gustaría realizar una reserva:%0A%0A` +
                     `*Nombre:* ${name}%0A` +
                     `*Fecha:* ${date}%0A` +
                     `*Personas:* ${guests}%0A%0A` +
                     `¿Tienen disponibilidad? Muchas gracias.`;
        
        // Crear link de WhatsApp
        const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
        
        // Efecto visual antes de redirigir
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#25d366', '#ffffff', '#d4af37']
        });

        // Redirigir después de un pequeño delay
        setTimeout(() => {
            window.open(waLink, '_blank');
        }, 800);
    });
}