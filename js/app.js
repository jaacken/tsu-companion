const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const searchResult = document.getElementById("searchResult");

searchButton.addEventListener("click", function () {
    const query = searchInput.value.trim();

    if (query === "") {
        searchResult.textContent = "Please enter a location.";
        return;
    }

    searchResult.textContent = "Searching for: " + query;
});