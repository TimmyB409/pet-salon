function Service(name, description, price){
    this.name = name;
    this.description = description;
    this.price = price;
}

$("#registerService").click(function(event){
    event.preventDefault();

    let service = [$("#service"), $("#description"), $("#price")]

    let missingValues = false

    for(i = 0; i < service.length; i++){
        if(service[i].val().trim(" ") == ""){
            missingValues = true;
            service[i].css("border", "solid red 1px");
        }else{
            service[i].removeAttr("style");
        }
    }

    if(!missingValues){
        for(i = 0; i < service.length; i++){
        service[i].val("");
        }
        return new Service(service[0], service[1], service[2]);
    }
});