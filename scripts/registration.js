let pet1 = {
    name: "Suzy",
    Age: 3,
    Gender: "Female",
    Service: "Wash",
    Breed: "French Bulldog"
}

let pet2 = {
    name: "Frank",
    Age: 1,
    Gender: "Male",
    Service: "Cut",
    Breed: "Persian"
}

let pet3 = {
    name: "Carol",
    Age: 2,
    Gender: "Female",
    Service: "Wash",
    Breed: "Golden Retreiver"
}

let pets = [pet1, pet2, pet3];

function displayPets(pets) {
    let registeredPetsContainer = document.getElementById("registered-pets");
    for(let i = 0; i < pets.length; i++){
        registeredPetsContainer.innerHTML += `<li>${pets[i].name}</li>`
    };
}

displayPets(pets);