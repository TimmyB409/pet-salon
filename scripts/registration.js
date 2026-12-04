function Pet(name, age, breed, gender, service){
    this.name = name
    this.age = age
    this.breed = breed
    this.gender = gender
    this.service = service
}

function registerPet(event){
    event.preventDefault();

    let petName = document.getElementById("petName");
    let petAge = document.getElementById("petAge");
    let petBreed = document.getElementById("petBreed");
    let petGender = document.getElementById("petGender");
    let petService = document.getElementById("petService");

    let pet = new Pet(petName.value, petAge.value, petBreed.value, petGender.value, petService.value);

    const values = Object.values(pet);
    const elements = [petName, petAge, petBreed, petGender, petService];
    let row = document.createElement("tr");
    let missingValues = false;

    for(let i = 0; i < values.length; i++){
        row.innerHTML += `<td>${values[i]}</td>`;
        if(values[i].trim(" ") == ""){
            missingValues = true;
            if(!elements[i].nextElementSibling){
                let required = document.createElement("p");
                required.style = "color: red"
                required.innerHTML = "This field is required"
                elements[i].after(required)
            }
        }
    }

    if(missingValues){
        return;
    }else{
        let deleteBtn = document.createElement("button");
        deleteBtn.classList.add("btn",  "btn-danger");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", (event) => {
            removeRow(event.currentTarget);
        });
        let deleteTd = document.createElement("td");
        deleteTd.append(deleteBtn);
        row.append(deleteTd)

        document.getElementById("tableBody").append(row)
        for(let i = 0; i < elements.length; i++){
            if(elements[i].nextElementSibling){
                elements[i].nextElementSibling.remove();
            }
        }
    }

    document.getElementById("petName").value = "";
    document.getElementById("petAge").value = "";
    document.getElementById("petBreed").value = "";
    document.getElementById("petGender").text = "Select a gender";
    document.getElementById("petGender").value = "";
    document.getElementById("petService").text = "Select a service";
    document.getElementById("petService").value = "";
}

function removeRow(button){
    if(confirm("Are you sure you want to remove this registraion?")){
        button.parentElement.parentElement.remove();
    }   
}