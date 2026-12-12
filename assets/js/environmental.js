
document.addEventListener("DOMContentLoaded", function () {

    // Information for each environmental application
    const mapInfo = {
        mangrove: {
            title: "A. Mangrove and Coastal Ecosystem Monitoring",
            description: "Explore mangrove distribution, vegetation condition, water coverage, and potential coastal ecosystem changes.",
            file: "mangrove.html"
        },

        urban: {
            title: "B. Urban Heat and Environmental Vulnerability",
            description: "Explore land surface temperature, urban heat hotspots, built-up areas, and vegetation coverage.",
            file: "urban-heat.html"
        },

        forest: {
            title: "C. Forest Cover and Land-Use Change",
            description: "Examine forest distribution, vegetation changes, forest loss, and land-use transitions.",
            file: "forest-change.html"
        },

        coastal: {
            title: "D. Coastal Water Environmental Monitoring",
            description: "Explore coastal water conditions, sediment patterns, turbidity indicators, and changes over time.",
            file: "coastal-water.html"
        }
    };

    // Get page elements
    const buttons = document.querySelectorAll(".env-button");
    const mapFrame = document.getElementById("environmental-map");
    const mapTitle = document.getElementById("map-title");
    const mapDescription = document.getElementById("map-text");

    // Switch between environmental applications
    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedMap = button.dataset.map;
            const map = mapInfo[selectedMap];

            if (!map) return;

            // Update map
            mapFrame.src = "environmental/maps/" + map.file;

            // Update title and description
            mapTitle.textContent = map.title;
            mapDescription.textContent = map.description;

            // Update active button
            buttons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");
        });

    });

});
