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