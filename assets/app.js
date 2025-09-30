const tasks = document.querySelector(".tasks")
const btnTask = document.getElementById("add-task")
const taskInput = document.getElementById("task-input") 
const errorMsg = document.getElementById("error-msg");


let counter = 0 
function addTasks () {

    let taskValue = taskInput.value.trim();
    if (taskValue === "") {
        errorMsg.textContent = " ⚠️  Enter a task name ";
        return;
    } else {
        errorMsg.textContent = ""; 
    }
    counter++;
    let taskId = `check-${counter}`

    const taskDiv = document.createElement("div")
    taskDiv.className =("form-check d-flex align-items-center justify-content-between my-3 fs-5")
    taskDiv.innerHTML = `
            <div class="task">
            <input class="form-check-input rounded-5 task-check" type="checkbox" value="" id="${taskId}">
            <label class="form-check-label" for="${taskId}">
                ${taskValue}
            </label>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg delete-task" viewBox="0 0 16 16">
            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
        </svg>
    `
    tasks.append(taskDiv)
    taskInput.value = ""

    const deleteBtn = taskDiv.querySelector(".delete-task");
    deleteBtn.addEventListener("click", () => {
        taskDiv.remove();
    });

    const checkBox = taskDiv.querySelector(".task-check")
    const label = taskDiv.querySelector("label")

    checkBox.addEventListener ("change" , ()=> {
        if (checkBox.checked) {
            label.style.textDecoration = "line-through";
            label.style.opacity = "0.6"
        }
        else {
            label.style.textDecoration = "none"
            label.style.opacity = "1"
        }
    })
}


btnTask.addEventListener("click", addTasks)

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTasks()
    }
})



