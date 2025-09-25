interface Product {
	id: number;
	title: string;
	price: number;
	description: string;
	category: string;
	image: string;
}

async function fetchAllProducts(): Promise<Product[]> {
	const response = await fetch('https://fakestoreapi.com/products');
	if (!response.ok) {
		throw new Error('Failed to fetch products');
	}
	return await response.json();
}


const PRODUCTS_PER_PAGE = 10;
let currentPage = 1;
let allProducts: Product[] = [];
let filteredProducts: Product[] = [];

function renderProductsPage(page: number) {
    const productsDiv = document.getElementById('products');
    if (!productsDiv) return;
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
    if (!paginationDiv) return;
    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
    let buttons = '';
    for (let i = 1; i <= totalPages; i++) {
        buttons += `<button class="pagination-btn" data-page="${i}" ${i === currentPage ? 'disabled' : ''}>${i}</button>`;
    }
    paginationDiv.innerHTML = buttons;
    Array.from(paginationDiv.querySelectorAll('.pagination-btn')).forEach(btn => {
        btn.addEventListener('click', (e) => {
            const page = Number((e.target as HTMLButtonElement).dataset.page);
            currentPage = page;
            renderProductsPage(currentPage);
            renderPagination();
        });
    });
}



function getSelectedCategory(): string {
    const categorySelect = document.getElementById('categorySelect') as HTMLSelectElement;
    return categorySelect ? categorySelect.value : 'all';
}

function getSelectedSort(): string {
    const sortSelect = document.getElementById('sortSelect') as HTMLSelectElement;
    return sortSelect ? sortSelect.value : 'default';
}

function applyFilters() {
    const searchInput = (document.getElementById('searchInput') as HTMLInputElement);
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const selectedCategory = getSelectedCategory();
    const selectedSort = getSelectedSort();

    let result = allProducts.filter(product =>
        (product.title.toLowerCase().includes(query) ||
         product.description.toLowerCase().includes(query) ||
         product.category.toLowerCase().includes(query)) &&
        (selectedCategory === 'all' || product.category === selectedCategory)
    );

    if (selectedSort === 'expensive') {
        result = result.slice().sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'cheap') {
        result = result.slice().sort((a, b) => a.price - b.price);
    }

    filteredProducts = result;
    currentPage = 1;
    renderProductsPage(currentPage);
    renderPagination();
}

function handleSearchInput() {
    const searchInput = (document.getElementById('searchInput') as HTMLInputElement);
    if (!searchInput) return;
    searchInput.addEventListener('input', applyFilters);
}

function handleSortInput() {
    const sortSelect = document.getElementById('sortSelect') as HTMLSelectElement;
    if (!sortSelect) return;
    sortSelect.addEventListener('change', applyFilters);
}

function handleCategoryInput() {
    const categorySelect = document.getElementById('categorySelect') as HTMLSelectElement;
    if (!categorySelect) return;
    categorySelect.addEventListener('change', applyFilters);
}

function populateCategories(products: Product[]) {
    const categorySelect = document.getElementById('categorySelect') as HTMLSelectElement;
    if (!categorySelect) return;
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
