function updateText(){
    //Update h2 text from "Getting Elements" to "Hello Class!"
    //1. Get the reference to the h2
    let title = document.getElementById("title");

    //2. Update the tet -> textContent or inner.html
    title.innerHTML = "<i>Hello Class!</i>";

    //update the p1 color to red and p2 to blue
    //1.Get the paragraphs
    let paragraphs = document.getElementsByClassName("text");
    console.log(paragraphs);

    paragraphs[0].style.color = "red";
    paragraphs[1].style.color = "blue";
}

function addItem(){
    // Get what we type in the input and doisplay the value in the browser
    //1. Get the value from the input
    let item = document.getElementById("item").value;
    
    //2. Display the item in the list
    let list = document.getElementById("list");
    list.innerHTML += `<li> ${item} </li>`

    //3. Clear the input field
    document.getElementById("item").value = "";
}