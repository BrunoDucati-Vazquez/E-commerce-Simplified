# Ecommerce Simplified

A modern product listing page built with HTML, CSS, and TypeScript. It fetches products from the Fake Store API and allows users to search, filter, and sort products interactively.

## Imagens da Aplicação

# Imagem da home page

<img width="1882" height="774" alt="image" src="https://github.com/user-attachments/assets/0df61e70-3369-4ead-9d84-643bbfbf740c" />

# Aplicando filtro de produtos mais caros para mais baratos

<img width="1870" height="861" alt="image" src="https://github.com/user-attachments/assets/66ec997d-beef-4b8e-9b9a-8be1fb62f34a" />

# Aplicando filtro de produtos que tenham "Mens"

<img width="1511" height="794" alt="image" src="https://github.com/user-attachments/assets/9844034a-7b21-4ecc-aed6-d229fba86366" />

#  Filtro de produtos que tenham "Mens" e que sejam da categoria men's category

<img width="1208" height="891" alt="image" src="https://github.com/user-attachments/assets/21501111-fba5-4b72-9b75-06d5c014411a" />

## Features

- **Product Cards:** Displays products in a grid of cards with images, price, description, and category.
- **Live Search:** Filters products as you type in the search box.
- **Sorting:** Sort by most expensive or least expensive products.
- **Category Filter:** Filter products by category using a dropdown.
- **Pagination:** Shows 10 products per page (2 rows of 5), with navigation buttons.

## Project Structure

```
├── images/
│   └── plus.png           # Search icon
├── pages/
│   └── index.html         # Main HTML file
├── scripts/
│   ├── index.js           # Compiled JS (from TypeScript)
│   └── index.ts           # Main TypeScript logic
├── styles/
│   └── index.css          # Main CSS styles
├── tsconfig.json          # TypeScript configuration
```

## How It Works

- On page load, products are fetched from `https://fakestoreapi.com/products`.
- Products are displayed as cards in a grid.
- The search input filters products by title, description, or category in real time.
- Sorting and category dropdowns update the displayed products instantly.
- Pagination controls allow navigation between product pages.

## Setup & Usage

1. **Install dependencies:**
   - Make sure you have TypeScript installed (`npm install -g typescript`).
2. **Compile TypeScript:**
   - Run `tsc` in the project root to compile `index.ts` to `index.js`.
3. **Open `pages/index.html` in your browser.**

## Customization

- Edit `styles/index.css` to change colors, spacing, or card appearance.
- Update `scripts/index.ts` to add new features or change filtering logic.

## External API

- [Fake Store API](https://fakestoreapi.com/) is used for product data.

## Credits

- UI and logic by Bruno Ducati
- Product data from Fake Store API

---
Feel free to modify and extend this project for your own needs!
