let searchInputEl = document.getElementById("searchInput");
let searchResultsEl = document.getElementById("searchResults");
let spinnerEL = document.getElementById("spinner");

function createAndAppendsearchResult(result) {
    let { link, title, description } = result;

    let resultItemEl = document.createElement("div");
    resultItemEl.classList.add("mb-5");

    let titleEl = document.createElement("a");
    titleEl.href = link;
    titleEl.target = "_blank";
    titleEl.textContent = title;
    titleEl.classList.add("result-title", "text-primary");
    resultItemEl.appendChild(titleEl);

    let breakEl = document.createElement("br");
    resultItemEl.appendChild(breakEl);

    let urlEl = document.createElement("a");
    urlEl.href = link;
    urlEl.target = "_blank";
    urlEl.textContent = link;
    urlEl.classList.add("result-url");
    resultItemEl.appendChild(urlEl);

    let descriptionEl = document.createElement("p");
    descriptionEl.textContent = description;
    descriptionEl.classList.add("link-description", "mt-1");
    resultItemEl.appendChild(descriptionEl);

    searchResultsEl.appendChild(resultItemEl);
}

function displayResults(searchResults) {
    spinnerEL.classList.add("hidden");

    for (let result of searchResults) {
        createAndAppendsearchResult(result);
    }
}

function searchWikipedia(event) {
    if (event.key === "Enter") {
        let searchInput = searchInputEl.value;

        searchResultsEl.textContent = "";
        spinnerEL.classList.remove("hidden");

        let url = "https://apis.ccbp.in/wiki-search?search=" + searchInput;

        fetch(url)
            .then(response => response.json())
            .then(jsondata => {
                displayResults(jsondata.search_results);
            });
    }
}

searchInputEl.addEventListener("keydown", searchWikipedia);
