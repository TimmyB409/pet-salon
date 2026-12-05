let p = $("#adjustableP");

$("#triggerEventBtn").click(function(){
    alert();
});

$("#hideP").click(function(){
    p.hide();
});

$("#showP").click(function(){
    p.show();
});

$("#toggleP").click(function(){
    p.toggle();
});

$("#changePText").click(function(){
    p.text(generateRandomText());
});

$("#applyCSS").click(function(){
    if(p.attr("style")?.includes("border")){
        p.removeAttr("style");
    }else{ 
        p.css({
        "border": "solid 1px red",
        "padding": "10px"
        });
    }
});

$("#applyCSSClass").click(function(){
    if(p.attr("class")?.includes("text-uppercase")){
        p.removeClass("text-uppercase");
    }else{ 
        p.addClass("text-uppercase")
    }
});

function generateRandomText(){
    const words = [
        "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo", "consequat"
    ]

    let newText = "Lorem";

    for(let i = 0; i < Math.random()*15 + 15; i++){
        newText += " ";
        newText += words[Math.floor(Math.random()*words.length)];
    }

    return newText;
}