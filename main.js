/*document.getElementById("submit").addEventListener("click",function(event){
    event.preventDefault();
    let input=document.getElementById("input").value;
    let listItems=document.createElement("li");
    listItems.textContent=input;
    document.getElementById("list").appendChild(listItems);

    document.getElementById("input").value="";
    let count_=0;
    count_++;
    let count=document.getElementById("list").children.length;
    console.log(count_);

    //let item=document.querySelector("#list li");
    //for (let i = 0; i < array.length; item++) {
        //const element = arrat item];
        
    }

})*/

document.getElementById("submit").addEventListener("click",function(){
    let task=document.getElementById("input").value;
    let list=document.getElementById("list");
    if (task=== "") {
        alert("enter a task")
        return;
        
    }
    //create a listitem
    let listItems=document.createElement("li");
    listItems.textContent=task;
    //create a delete button
    let deleteBtn=document.createElement("button");
    deleteBtn.textContent="delete";
    //create a toggle button
    let Toggle=document.createElement("button");
    Toggle.textContent="Mark as done";
    //append the delete button
    listItems.appendChild(deleteBtn);
    //append a toggle button
    listItems.appendChild(Toggle);
    //append list item in a list
    list.appendChild(listItems);

    //adding functionality to delete button
    deleteBtn.addEventListener("click",function(){

        list.removeChild(listItems)
    })
   //adding functionality to the toggle button
    Toggle.addEventListener("click",function(){
        listItems.style.textDecoration="line-through";

    })


    
    document.getElementById("input").value="";
})

