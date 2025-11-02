let input = document.querySelector(".inp");
let button = document.querySelector("button");
let ol = document.querySelector("ol");
let check = document.querySelector("#task");

button.addEventListener("click" , function(){
    let text = input.value.trim();
    if (text === "") {
        alert("Please enter a valid item!");
        return; 
    }
    let item = document.createElement("li");
    let check = document.createElement("input");  
    check.type = "checkbox";
    check.classList.add("check");

    let p = document.createElement("p");
    p.innerText = input.value;
    p.id = "pTagOfList";

    let item_btn = document.createElement("button");
    item_btn.innerText = "X";
    item_btn.classList.add("delete-btn");

    item.appendChild(check);
    item.appendChild(p);
    item.appendChild(item_btn);
    ol.appendChild(item);

    input.value = "";
});

ol.addEventListener("click" , function(event){
    if(event.target.nodeName === "BUTTON"){
        let listitem = event.target.parentElement;
        listitem.remove();
    }
});


ol.addEventListener("change", function (event) {
    if (event.target.type === "checkbox") {
        let text = event.target.nextElementSibling;
        if (event.target.checked) {
            text.style.textDecoration = "line-through";
            text.style.color = "gray";
            text.style.opacity = "0.95";
        } else {
            text.style.textDecoration = "none";
            text.style.color = "#e0e0e0";
            text.style.opacity = "1";
        }
    }
});