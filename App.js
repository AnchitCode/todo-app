let tasks = [];

document.addEventListener("DOMContentLoaded", () => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks) {
        tasks = storedTasks;
        updateTasksList();
        updateStats();
    }
});

const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

const addTask = () => {
    const taskInput = document.getElementById("taskInput");
    const text = taskInput.value.trim();

    if (!text) return;

    tasks.push({ text, completed: false });
    taskInput.value = "";
    updateTasksList();
    updateStats();
    saveTasks();
};

const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTasksList();
    updateStats();
    saveTasks();
};

const deleteTask = (index) => {
    tasks.splice(index, 1);
    updateTasksList();
    updateStats();
    saveTasks();
};

const editTask = (index) => {
    const taskInput = document.getElementById("taskInput");
    taskInput.value = tasks[index].text;
    deleteTask(index);
};

const updateStats = () => {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    const progress = total === 0 ? 0 : (completed / total) * 100;

    document.getElementById("progress").style.width = `${progress}%`;
    document.getElementById("numbers").innerText = `${completed} / ${total}`;

    if (total && completed === total) {
        blastConfetti();
    }
};

const updateTasksList = () => {
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div class="taskItem">
                <div class="task ${task.completed ? "completed" : ""}">
                    <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}>
                    <p>${task.text}</p>
                </div>
                <div class="icons">
                    <img src="./img/edit.png" alt="edit">
                    <img src="./img/bin.png" alt="delete">
                </div>
            </div>
        `;

        li.querySelector(".checkbox")
            .addEventListener("change", () => toggleTaskComplete(index));

        li.querySelector(".icons img:first-child")
            .addEventListener("click", () => editTask(index));

        li.querySelector(".icons img:last-child")
            .addEventListener("click", () => deleteTask(index));

        taskList.appendChild(li);
    });
};

document.getElementById("taskForm").addEventListener("submit", (e) => {
    e.preventDefault();
    addTask();
});

const blastConfetti = () => {
    confetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.7 }
    });
};






// document.addEventListener("DOMContentLoaded",()=>{
//     const storedTasks = JSON.parse(localStorage.getItem('tasks'))

//     if(storedTasks){
//         storedTasks.forEach((task)=>task.push(task))
//         updateTasksList()
//         updateStats();
//     }

// })
// let tasks =[];
// const saveTasks=()=>{
//     localStorage.setItem('tasks',JSON.stringify(tasks))
// }
// const addTask = () => {
//     const taskInput = document.getElementById("taskInput");
//     const text = taskInput.value .trim();

//     if(text){
//         tasks.push({text:text,completed:false});
//         taskInput.value="";
//         updateTasksList();
//         updateStats();
//         saveTasks();
//     }
// };
// const toggleTastComplete = (index) =>{
//     tasks[index].completed=!tasks[index].completed;
//     updateTasksList();
//     updateStats();
//     saveTasks();
// };
// const deleteTask = (index) =>{
//     tasks.splice(index,1)
//     updateTasksList();
//     updateStats();
//     saveTasks();
// };

// const editTask = (index)=>{
//     const taskInput = document.getElementById('taskInput')
//     taskInput.value=tasks[index].text

//     tasks.splice(index,1)
//     updateTasksList();
//     updateStats();
//     saveTasks();
// };

// const updateStats = () =>{
//     const completedTasks = tasks.filter(task=>task.completed).length
//     const totalTasks = tasks.length
//     const progress = ( completedTasks/totalTasks )*100

//     const progressBar = document.getElementById('progress')

//     progressBar.style.widows = `${progress}%`;

//     document.getElementById('numbers').innerText =`${completedTasks} /${totalTasks}`;

//     if(tasks.length && completedTasks == totalTasks){
//         blaskconfetti();
//     }

// };

 
// const updateTasksList = ()=>{
//     const taskList = document.getElementById('task-list')
//     taskList.innerHTML = ''

//     tasks.forEach(task ,index =>{
//         const listItem = document.createElement('li')

//         listItem.innerHTML = `
//         <div class="taskItem">
//              <div class="task ${task.completed ? 'completed':''}">
//                <input type="checkbox" class ="checkbox" ${
//                 task.completed ?"checked":" "
//             }/>
//                <p>${task.text}</p>
//             </div>
//             <div class="icons">
//               <img src="./img/edit.png" onClick="editTask(${index})" />
//               <img src"./img/bin.png" onClick ="deleteTask(${index})" />
//             </div>
//         </div>
//         `;
//         listItem.addEventListener('change',()=> toggleTastComplete(index))
//         taskList.appendChild(listItem);
//     });
// }
// document.getElementById('newTask').addEventListener('click' ,function(e){
//     e.preventDefault()

//     addTask();
// })

// const blaskconfetti = ()=>{
//     const count = 200,
//   defaults = {
//     origin: { y: 0.7 },
//   };

// function fire(particleRatio, opts) {
//   confetti(
//     Object.assign({}, defaults, opts, {
//       particleCount: Math.floor(count * particleRatio),
//     })
//   );
// }

// fire(0.25, {
//   spread: 26,
//   startVelocity: 55,
// });

// fire(0.2, {
//   spread: 60,
// });

// fire(0.35, {
//   spread: 100,
//   decay: 0.91,
//   scalar: 0.8,
// });

// fire(0.1, {
//   spread: 120,
//   startVelocity: 25,
//   decay: 0.92,
//   scalar: 1.2,
// });

// fire(0.1, {
//   spread: 120,
//   startVelocity: 45,
// });
// }