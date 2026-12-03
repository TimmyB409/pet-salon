//Primitive / Basic
let name = "Andrew";
let age = 30;
let isStudent = false;

let name2 = "Fernanda";
let age2 = 34;
let isStudent2 = false;

//Non-Primitive / Advanced (Complex)

let student1 = {
    name: "Fernanda",
    age: 34,
    isStudent: false
};

// 1. Access properties -> .
student1.age
console.log(student1.name);
console.log(student1.age);
console.log(student1.isStudent);

//Excercise:
//Create 2 more object literals -> student2 and student3.
//Print their values
//Note: Values can be anything, but properties should be name, age, and isStudent

let student2 = {
    name: "Brad",
    age: 27,
    isStudent: true
};

let student3 = {
    name: "Wanda",
    age: 24,
    isStudent: true
};

console.log(student2.name);
console.log(student2.age);
console.log(student2.isStudent);

console.log(student3.name);
console.log(student3.age);
console.log(student3.isStudent);

//New Concept - Interpolation
console.log(`My name is ${student2.name}. My age is ${student2.age}.`)

let sentenceContainer = document.getElementById("sentence");

sentenceContainer.innerHTML = 
    `<li> Student 1: ${student2.name}</li>
    <li> Student 2: ${student3.name}</li>`

// ---------ARRAYS RECAP--------
//1. Define the array -> []

let studentsList = ["Justin", "Desiree", "Vladimir", "Andrew", "Fernanda"];

//2. Access an item -> [index]

studentsList[0]; // -> Justin
console.log(studentsList[2]);
console.log(studentsList[1]);

// 3. Travel an array -> for loop

for(let i = 0; i < studentsList.length; i++){
    console.log(studentsList[i]);
}

// 4. Array of objects

let professorsList = [
    {
        name: "Samantha",
        email: "sjimenez@sdgku.edu",
        age: 36
    },
    {
        name: "Fernanda",
        email: "fmurillo@sdgku.edu",
        age: 29
    },
    {
        name: "Adrian",
        email: "arodriguez@sdgku.edu",
        age: 38
    }
];


// Excercise:
// Log the first professor's name to the console
// log the third professor's age
// log this sentence with the first professor's information
// `Hey, this is _____ and my email is ______.`

console.log(professorsList[0].name);
console.log(professorsList[2].age);
console.log(`Hey, this is ${professorsList[2].name} and my email is ${professorsList[2].email}.`)

// -------Object Constructor-------

function Student(name, email, cohort){
    this.name = name
    this.email = email
    this.cohort = cohort
}

// 1. Create an object using the constructor function

let student4 = new Student("walter", "wwhite@sdgku.edu", 73);

console.log(student4)