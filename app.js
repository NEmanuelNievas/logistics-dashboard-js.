// Variables globales
const productForm = document.getElementById('productForm');
const productNameInput = document.getElementById('productName');
const quantityInput = document.getElementById('quantity');
const unitPriceInput = document.getElementById('unitPrice');
const tableBody = document.getElementById('tableBody');
const totalValueSpan = document.getElementById('totalValue');
const emptyState = document.getElementById('emptyState');

let products = [];

// Cargar datos del localStorage al iniciar
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    renderTable();
    updateTotal();
});

// Agregar producto al formulario
productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const product = {
        id: Date.now(), // ID único basado en timestamp
        name: productNameInput.value.trim(),
        quantity: parseInt(quantityInput.value),
        unitPrice: parseFloat(unitPriceInput.value)
    };
    
    if (product.name && product.quantity > 0 && product.unitPrice >= 0) {
        products.push(product);
        saveProducts();
        renderTable();
        updateTotal();
        
        // Limpiar formulario
        productForm.reset();
        productNameInput.focus();
    }
});

// Renderizar la tabla
function renderTable() {
    tableBody.innerHTML = '';
    
    if (products.length === 0) {
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    products.forEach((product) => {
        const subtotal = product.quantity * product.unitPrice;
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td class="product-name">${escapeHtml(product.name)}</td>
            <td class="text-center">${product.quantity}</td>
            <td class="text-right">$${product.unitPrice.toFixed(2)}</td>
            <td class="text-right subtotal">$${subtotal.toFixed(2)}</td>
            <td class="text-center">
                <button class="btn btn-delete" onclick="deleteProduct(${product.id})">
                    🗑️ Eliminar
                </button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Eliminar producto
function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    saveProducts();
    renderTable();
    updateTotal();
}

// Actualizar el valor total
function updateTotal() {
    const total = products.reduce((sum, product) => {
        return sum + (product.quantity * product.unitPrice);
    }, 0);
    
    totalValueSpan.textContent = total.toFixed(2);
}

// Guardar en localStorage
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

// Cargar desde localStorage
function loadProducts() {
    const saved = localStorage.getItem('products');
    products = saved ? JSON.parse(saved) : [];
}

// Función para escapar caracteres HTML (prevenir inyecciones)
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
