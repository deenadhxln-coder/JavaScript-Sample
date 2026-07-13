//define the count
let count=0;

//function to display the count
function updatecount(){
    document.getElementById("count").innerHTML=count;
}

//function to increase the count
function increasecount(){
    count++;
    updatecount();
}

//function to decrease the count
function decreasecount(){
    count--;
    updatecount();
}

//function to reset the count
function Resetcount(){
    count=0;
    updatecount();
}

//function to save the count
function Savecount(){
    localStorage.setItem("count",count);
}

//function to load the count
function Loadcount(){
    let saved=localStorage.getItem("count");
    if(saved !==null){
        count=Number(saved);
    }
    updatecount();
}