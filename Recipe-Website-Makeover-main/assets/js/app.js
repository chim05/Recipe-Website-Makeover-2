class RecipeApp {
    constructor() {
        this.recipes = [
            {
                id: 1,
                name: "Classic Pancakes",
                category: "breakfast",
                description: "Fluffy homemade pancakes.",
                image: "https://images-gmi-pmc.edge-generalmills.com/df109202-f5dd-45a1-99b4-f10939afd509.jpg",
                url: "https://www.allrecipes.com/recipe/21014/good-old-fashioned-pancakes/"
            },
            {
                id: 2,
                name: "Spaghetti Bolognese",
                category: "dinner",
                description: "Traditional Italian pasta dish.",
                image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
                url: "https://www.bbcgoodfood.com/recipes/best-spaghetti-bolognese-recipe"
            },
            {
                id: 3,
                name: "Chocolate Cake",
                category: "dessert",
                description: "Rich and moist chocolate cake.",
                image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
                url: "https://www.allrecipes.com/recipe/17528/extreme-chocolate-cake/"
            },
            {
                id: 4,
                name: "Chicken Caesar Salad",
                category: "lunch",
                description: "Crisp romaine with grilled chicken.",
                image: "https://images.unsplash.com/photo-1551248429-40975aa4de74",
                url: "https://www.delish.com/cooking/recipe-ideas/a19636089/classic-caesar-salad-recipe/"
            }
        ];

        this.currentFilter = "all";
        this.searchTerm = "";

        this.init();
    }

    init() {
        this.bindEvents();
        this.renderRecipes();
    }

    bindEvents() {
        document.getElementById("recipe-search").addEventListener("input", (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.renderRecipes();
        });

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                e.target.classList.add("active");
                this.currentFilter = e.target.dataset.category;
                this.renderRecipes();
            });
        });

        document.querySelectorAll("[data-section]").forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
                document.getElementById(e.target.dataset.section).classList.add("active");
            });
        });
    }

    getFilteredRecipes() {
        let filtered = this.recipes;

        if (this.currentFilter !== "all") {
            filtered = filtered.filter(r => r.category === this.currentFilter);
        }

        if (this.searchTerm) {
            filtered = filtered.filter(r =>
                r.name.toLowerCase().includes(this.searchTerm)
            );
        }

        return filtered;
    }

    renderRecipes() {
        const grid = document.getElementById("recipe-grid");
        const noResults = document.getElementById("no-results");
        const filtered = this.getFilteredRecipes();

        if (filtered.length === 0) {
            grid.innerHTML = "";
            noResults.style.display = "block";
            return;
        }

        noResults.style.display = "none";

        grid.innerHTML = filtered.map(recipe => `
            <div class="recipe-card">
                <img src="${recipe.image}" class="recipe-image">
                <div class="recipe-content">
                    <h3 class="recipe-title">${recipe.name}</h3>
                    <p class="recipe-description">${recipe.description}</p>
                    <a href="${recipe.url}" target="_blank" rel="noopener noreferrer" class="view-btn">
                        View Recipe
                    </a>
                </div>
            </div>
        `).join("");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new RecipeApp();
});