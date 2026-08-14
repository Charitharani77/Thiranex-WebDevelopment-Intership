const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filters = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

renderTasks();



addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        addTask();
    }

});



filters.forEach(button=>{

    button.addEventListener("click",function(){

        filters.forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

        currentFilter=this.dataset.filter;

        renderTasks();

    });

});



taskList.addEventListener("click",function(e){

    const id = Number(e.target.closest("li")?.dataset.id);

    if (!id) return;

    if(e.target.classList.contains("delete")){

        deleteTask(id);

    }

    else if(e.target.classList.contains("edit")){

        editTask(id);

    }

    else if(e.target.classList.contains("check")){

        toggleTask(id);

    }

});



function addTask(){

    const text=taskInput.value.trim();

    if(text==="") return;

    tasks.push({

        id:Date.now(),

        text:text,

        completed:false

    });

    save();

    taskInput.value="";

    renderTasks();

}



function renderTasks(){

    taskList.innerHTML="";

    let filtered=tasks;

    if(currentFilter==="active"){

        filtered=tasks.filter(task=>!task.completed);

    }

    if(currentFilter==="completed"){

        filtered=tasks.filter(task=>task.completed);

    }

    filtered.forEach(task=>{

        const li=document.createElement("li");

        li.dataset.id=task.id;

        li.innerHTML=`

        <div class="task">

        <input
        class="check"
        type="checkbox"
        ${task.completed?"checked":""}>

        <span class="${task.completed?"completed":""}">
        ${task.text}
        </span>

        </div>

        <div class="actions">

        <button class="edit">
        Edit
        </button>

        <button class="delete">
        Delete
        </button>

        </div>

        `;

        taskList.appendChild(li);

    });

}



function deleteTask(id){

    tasks=tasks.filter(task=>task.id!==id);

    save();

    renderTasks();

}



function toggleTask(id){

    tasks=tasks.map(task=>{

        if(task.id===id){

            task.completed=!task.completed;

        }

        return task;

    });

    save();

    renderTasks();

}



function editTask(id){

    const task=tasks.find(task=>task.id===id);

    const newText=prompt("Edit Task",task.text);

    if(newText===null) return;

    task.text=newText.trim();

    save();

    renderTasks();

}



function save(){

    localStorage.setItem(

        "tasks",

        JSON.stringify(tasks)

    );

}