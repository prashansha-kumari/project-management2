let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

function addTask(){

    const taskInput =
        document.getElementById("taskInput");

    const deadlineInput =
        document.getElementById("deadlineInput");

    const taskName = taskInput.value.trim();
    const deadline = deadlineInput.value;

    if(taskName === "" || deadline === ""){
        alert("Please fill all fields");
        return;
    }

    tasks.push({
        name: taskName,
        deadline: deadline,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    deadlineInput.value = "";
}

function renderTasks(){

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li =
            document.createElement("li");

        li.classList.add("task");

        const today =
            new Date();

        const dueDate =
            new Date(task.deadline);

        let overdue =
            !task.completed &&
            dueDate < today;

        li.innerHTML = `
            <div class="task-info">
                <h3 class="${task.completed ? 'completed' : ''}">
                    ${task.name}
                </h3>

                <p>
                    Deadline:
                    ${task.deadline}
                </p>

                ${
                    overdue
                    ?
                    `<p class="overdue">
                        ⚠ Overdue
                    </p>`
                    :
                    ''
                }
            </div>

            <div class="actions">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${index})"
                >
                    ${
                        task.completed
                        ?
                        'Undo'
                        :
                        'Complete'
                    }
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${index})"
                >
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    updateDashboard();
}

function toggleTask(index){

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    renderTasks();
}

function updateDashboard(){

    let total = tasks.length;

    let completed =
        tasks.filter(
            task => task.completed
        ).length;

    let pending =
        total - completed;

    document.getElementById(
        "totalTasks"
    ).innerText = total;

    document.getElementById(
        "completedTasks"
    ).innerText = completed;

    document.getElementById(
        "pendingTasks"
    ).innerText = pending;

    let percentage =
        total === 0
        ? 0
        : Math.round(
            (completed/total)*100
        );

    document.getElementById(
        "progress"
    ).style.width =
        percentage + "%";

    document.getElementById(
        "progressText"
    ).innerText =
        percentage + "% Completed";

    let health =
        document.getElementById(
            "healthStatus"
        );

    if(percentage >= 80){
        health.innerHTML =
        "🟢 Good";
    }
    else if(percentage >= 40){
        health.innerHTML =
        "🟡 Average";
    }
    else{
        health.innerHTML =
        "🔴 Critical";
    }
}

function searchTask(){

    let value =
        document
        .getElementById("search")
        .value
        .toLowerCase();

    let items =
        document.querySelectorAll(".task");

    items.forEach(item=>{

        let text =
            item.innerText
            .toLowerCase();

        item.style.display =
            text.includes(value)
            ? "flex"
            : "none";
    });
}