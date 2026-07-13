let tasks =[];

//function to display tasks
function displayTasks(){
    let html="";
    for(i=0; i<tasks.length; i++){
        html += "<li>" + tasks[i] +"<button onclick='removetasks(" +i+ ")';>x</button></li>";

        document.getElementById("list").innerHTML=html;
    }
}

//function to Add tasks
function addtask(){
    let taskinput=document.getElementById("task");
    let text=taskinput.value;
    if(text === ""){
        return;
    }
    tasks.push(text);
    taskinput.value="";
    saveTasks();
    displayTasks();
}

//function to remove tasks
function removetasks(i){
    tasks.splice(i,1);
    saveTasks();
    displayTasks();
}

//function to clear tasks
function clearAll(){
    tasks=[];
    saveTasks();
    displayTasks();
}

//function to Save Tasks
function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

//function to Load Tasks
function LoadTasks(){
    let saved=localStorage.getItem("tasks");
    if(saved!==null){
        tasks=JSON.parse(saved);
    }
}

//function to Load and Display Tasks when page loads
LoadTasks();
displayTasks();