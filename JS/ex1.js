// Character list. Each house has a name and a code
const houses = [
{
code: "ST",
name: "Stark"
},
{
code: "LA",
name: "Lannister"
},
{
code: "BA",
name: "Baratheon"
},
{
code: "TA",
name: "Targaryen"
}
];

// Return an array of characters belonging to a house
const getCharacters = houseCode => {
switch (houseCode) {
case "ST":
return ["Eddard", "Catelyn", "Robb", "Sansa", "Arya", "Jon Snow"];
case "LA":
return ["Tywin", "Cersei", "Jaime", "Tyrion"];
case "BA":
return ["Robert", "Stannis", "Renly"];
case "TA":
return ["Aerys", "Daenerys", "Viserys"];
default:
return []; // Empty array
}
};

// Complete this code so that:
// The house dropdown list is filled during page load.
const houseSelect = document.getElementById("house");

// iterate over the houses array to create option elements
houses.forEach(house => {
    const option = document.createElement("option");
    option.value = house.code;
    option.textContent = house.name;
    houseSelect.appendChild(option);
});

// The list of characters is shown whenever the user selects a new house in the list.
houseSelect.addEventListener("change", event => {
    const selectedHouse = event.target.value;
    const characters = getCharacters(selectedHouse);
    const charactersList = document.getElementById("characters");
    charactersList.innerHTML = ""; // Clear previous characters
    characters.forEach(character => {
        const li = document.createElement("li");
        li.textContent = character;
        charactersList.appendChild(li);
    });
});
