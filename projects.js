const categoryFilter = document.getElementById("category-filter");
const cards = document.querySelectorAll(".project-card");

categoryFilter.addEventListener("change", () => {
    const selectedCategory = categoryFilter.value;

    for (const card of cards) {
        const matches =
            selectedCategory === "all" ||
            card.dataset.category === selectedCategory;

        card.hidden = !matches;
    }
});