import { useState } from "react";
import productsData from "./data/products.json";
import { SearchBar } from "./components/SearchBar";
import { ProductList } from "./components/ProductList";

export function CatalogPage() {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Todas");

    const categories = [
        "Todas",
        ...new Set(productsData.map((product) => product.category)),
    ];

function filterProducts(search, selectedCategory) {
        return productsData.filter((product) => {
            // 1. Filtro de Categoria: Se for "Todas", ignora o filtro. 
            // Caso contrário, verifica se a categoria do produto é igual à selecionada.
            const matchesCategory = 
                selectedCategory === "Todas" || product.category === selectedCategory;

            // 2. Filtro de Busca: Transforma tudo em minúsculo para ignorar o Case Sensitive.
            const matchesSearch = 
                product.name.toLowerCase().includes(search.toLowerCase());

            // O produto só aparece se passar em ambos os filtros
            return matchesCategory && matchesSearch;
        });
    }

    const filteredProducts = filterProducts(search, selectedCategory);

    return (
        <main style={{ padding: "20px" }}>
            <h1>Loja de produtos</h1>
            <nav className="category-menu">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={category === selectedCategory ? "active" : ""}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </nav>

            <SearchBar search={search} setSearch={setSearch} />
            <ProductList products={filteredProducts} />
        </main>
    );
}