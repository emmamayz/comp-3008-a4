const searchBar = document.getElementById("job-search");
const searchSuggestions = document.getElementById("autocomplete-dropdown");
const ottawaSuggestion = document.getElementById("ottawa-suggestion");
const torontoSuggestion = document.getElementById("toronto-suggestion");

searchBar.addEventListener("keydown", (event) => {
    //searched this up
    if(event.key === "Enter") {
        searchSuggestions.hidden = true;
        const newSearch = searchBar.value.trim();
        sessionStorage.setItem("searchQuery", newSearch);
        window.location.href = "results.html"
    } else {
        const currentSearch = searchBar.value.trim().toLowerCase();
        if(currentSearch.includes("softw")){
            searchSuggestions.hidden = false;
        } else {
            searchSuggestions.hidden = true;
        }
    }

});

ottawaSuggestion.addEventListener("click", () =>{
    searchSuggestions.hidden = true;
    sessionStorage.setItem("searchQuery", "software engineering internship in ottawa");
    window.location.href = "results.html";
});

torontoSuggestion.addEventListener("click", () =>{
    searchSuggestions.hidden = true;
    sessionStorage.setItem("searchQuery", "software engineering internship in toronto");
    window.location.href = "results.html";
});

