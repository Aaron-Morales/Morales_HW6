//In this exercise, you'll have to assist the user in selecting a country. As they enter
//the country name in an input box, the page shows a list of corresponding countries.
//Clicking on a suggested country replaces the value in the input box.

//To keep things simple, only countries starting with a "A" letter are taken into account.
//Here is the HTML code that creates the input box.

// Country list
const countryList = [
"Afghanistan",
"Albania",
"Algeria",
"Andorra",
"Angola",
"Anguilla",
"Antarctica",
"Antigua-and-Barbuda",
"Argentina",
"Armenia",
"Aruba",
"Australia",
"Autria",
"Azerbaïjan"
];

// Complete this code to implement country autocompletion.
const countryInput = document.getElementById("country");
const suggestionsDiv = document.getElementById("suggestions");

countryInput.addEventListener("input", () => {
    const query = countryInput.value.toLowerCase();
    suggestionsDiv.innerHTML = ""; // Clear previous suggestions
    if (query) {
        const suggestions = countryList.filter(country => country.toLowerCase().startsWith(query));
        suggestions.forEach(suggestedCountry => {
            const div = document.createElement("div");
            div.textContent = suggestedCountry;
            div.addEventListener("click", () => {
                countryInput.value = suggestedCountry;
                suggestionsDiv.innerHTML = ""; // Clear suggestions
            });
            suggestionsDiv.appendChild(div);
        });
    }
});
