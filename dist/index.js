"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function fetchAllProducts() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        return yield response.json();
    });
}
const PRODUCTS_PER_PAGE = 10;
let currentPage = 1;
let allProducts = [];
let filteredProducts = [];
function renderProductsPage(page) {
    const productsDiv = document.getElementById('products');
    if (!productsDiv)
        return;
    const startIdx = (page - 1) * PRODUCTS_PER_PAGE;
    const endIdx = startIdx + PRODUCTS_PER_PAGE;
    const productsToShow = filteredProducts.slice(startIdx, endIdx);
    productsDiv.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}" class="product-image"/>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-price">$${product.price}</p>
            <p class="product-description">${product.description}</p>
            <p class="product-category">${product.category}</p>
        </div>
    `).join('');
}
function renderPagination() {
    const paginationDiv = document.getElementById('pagination');
    if (!paginationDiv)
        return;
    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
    let buttons = '';
    for (let i = 1; i <= totalPages; i++) {
        buttons += `<button class="pagination-btn" data-page="${i}" ${i === currentPage ? 'disabled' : ''}>${i}</button>`;
    }
    paginationDiv.innerHTML = buttons;
    Array.from(paginationDiv.querySelectorAll('.pagination-btn')).forEach(btn => {
        btn.addEventListener('click', (e) => {
            const page = Number(e.target.dataset.page);
            currentPage = page;
            renderProductsPage(currentPage);
            renderPagination();
        });
    });
}
function getSelectedCategory() {
    const categorySelect = document.getElementById('categorySelect');
    return categorySelect ? categorySelect.value : 'all';
}
function getSelectedSort() {
    const sortSelect = document.getElementById('sortSelect');
    return sortSelect ? sortSelect.value : 'default';
}
function applyFilters() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const selectedCategory = getSelectedCategory();
    const selectedSort = getSelectedSort();
    let result = allProducts.filter(product => (product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)) &&
        (selectedCategory === 'all' || product.category === selectedCategory));
    if (selectedSort === 'expensive') {
        result = result.slice().sort((a, b) => b.price - a.price);
    }
    else if (selectedSort === 'cheap') {
        result = result.slice().sort((a, b) => a.price - b.price);
    }
    filteredProducts = result;
    currentPage = 1;
    renderProductsPage(currentPage);
    renderPagination();
}
function handleSearchInput() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput)
        return;
    searchInput.addEventListener('input', applyFilters);
}
function handleSortInput() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect)
        return;
    sortSelect.addEventListener('change', applyFilters);
}
function handleCategoryInput() {
    const categorySelect = document.getElementById('categorySelect');
    if (!categorySelect)
        return;
    categorySelect.addEventListener('change', applyFilters);
}
function populateCategories(products) {
    const categorySelect = document.getElementById('categorySelect');
    if (!categorySelect)
        return;
    const categories = Array.from(new Set(products.map(p => p.category)));
    categorySelect.innerHTML = '<option value="all">All Categories</option>' +
        categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
}
fetchAllProducts()
    .then((products) => {
    allProducts = products;
    filteredProducts = products;
    populateCategories(products);
    renderProductsPage(currentPage);
    renderPagination();
    handleSearchInput();
    handleSortInput();
    handleCategoryInput();
})
    .catch((error) => {
    console.error('Error loading products:', error);
});
