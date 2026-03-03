const videos = [
    // Street Food
    { id: "94YJJNOPNDA", title: "Karachi Street Food Tour", category: "street" },
    { id: "aleED1mc5kI", title: "Chicken Karahi Dhaba Style", category: "street" },
    { id: "edK8mhnWtGg", title: "Famous Biryani Recipe", category: "street" },
    { id: "sv3TXMSv6Lw", title: "Halwa Puri Breakfast", category: "street" },
    { id: "lN3qyaSYkGc", title: "Chapli Kabab Street Style", category: "street" },

    // Desserts
    { id: "qIaU4J1TeHY", title: "Gulab Jamun Recipe", category: "dessert" },
    { id: "5dWboscAiAc", title: "Kheer Recipe", category: "dessert" },
    { id: "Yr9gem7IYNY", title: "Chocolate Cake", category: "dessert" },
    { id: "aFmmpiMv6ok", title: "Ras Malai Special", category: "dessert" },
    { id: "BiFI1y9iolk", title: "Custard Trifle", category: "dessert" },

    // BBQ
    { id: "j1rgZZUsS2Q", title: "BBQ Tikka Recipe", category: "bbq" },
    { id: "H4E92hbeoqM", title: "Seekh Kabab", category: "bbq" },
    { id: "ykGlA9rz6Ds", title: "Grilled Fish BBQ", category: "bbq" },
    { id: "b6rRi16j6wY", title: "Malai Boti", category: "bbq" },
    { id: "9EP3VUu8EAU", title: "BBQ Platter Special", category: "bbq" },

    // Traditional
    { id: "Ek7DRekqooQ", title: "Nihari Recipe", category: "traditional" },
    { id: "bPAnr8XxuyQ", title: "Paya Recipe", category: "traditional" },
    { id: "3V6m8kXfMcY", title: "Aloo Gosht", category: "traditional" },
    { id: "ESTc8Z2jlm8", title: "Saag Makai Roti", category: "traditional" },
    { id: "9cmVefrtlac", title: "Daal Chawal", category: "traditional" }
];

const container = document.getElementById("videoContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const darkModeToggle = document.getElementById("darkModeToggle");

function displayVideos(filteredVideos) {
    container.innerHTML = "";

    filteredVideos.forEach(video => {
        const card = document.createElement("div");
        card.classList.add("video-card");

        card.innerHTML = `
            <iframe src="https://www.youtube.com/embed/${video.id}" 
            frameborder="0" allowfullscreen></iframe>
            <h3>${video.title}</h3>
        `;

        container.appendChild(card);
    });
}

function filterVideos() {
    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;

    const filtered = videos.filter(video => {
        const matchesSearch = video.title.toLowerCase().includes(searchValue);
        const matchesCategory = categoryValue === "all" || video.category === categoryValue;

        return matchesSearch && matchesCategory;
    });

    displayVideos(filtered);
}

searchInput.addEventListener("input", filterVideos);
categoryFilter.addEventListener("change", filterVideos);

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

displayVideos(videos);
