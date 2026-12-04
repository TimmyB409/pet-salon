function Product(name, price, category){
    this.name = name
    this.price = price
    this.category = category
}

function registerProduct(event){
    event.preventDefault();

    let productName = document.getElementById("productName").value;
    let productPrice = document.getElementById("productPrice").value;
    let productCategory = document.getElementById("productCategory").value;

    let product = new Product(productName, productPrice, productCategory);

    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.category}</td>
        <td><button class="btn btn-danger">Delete</button></td>;
    `;
    document.getElementById("tableBody").append(row)

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productCategory").value = "";
}