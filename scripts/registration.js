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

function Pet(name, age, breed, gender, service){
    this.name = name
    this.age = age
    this.breed = breed
    this.gender = gender
    this.service = service
}

let pet4 = new Pet("Tony", 4, "Husky", "male", "Wash");
let pet5 = new Pet("Trina", 2, "Sphinx", "female", "Cut");
let pet6 = new Pet("Charles", 1, "German Shepherd", "male", "Wash");

pets.push(pet4, pet5, pet6);

displayPets(pets);