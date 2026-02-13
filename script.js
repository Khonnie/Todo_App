const input = document.getElementById('inputTask');
const addButton = document.getElementById('addBtn');
const ul = document.getElementById('tasklist');                                                                

const a_all = document.getElementById('all');
const a_active = document.getElementById('active');
const a_completed = document.getElementById('completed');
const p = document.getElementById('pheader');
const clear_button = document.getElementById('clear');
const itemsleft = document.getElementById('itemleft');

let userTasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// ADD TASK
function addTask() {                                  
    const taskText = input.value.trim();                                             
    if (taskText === '') return;

    const userTask = {
        id: Date.now(),
        taskText:taskText,
        completed: false
    };

    userTasks.push(userTask);
    localStorage.setItem('tasks', JSON.stringify(userTasks));
    input.value = '';

    applyFilter();
}

// DISPLAY 
function display(tasks) {
    ul.innerHTML = '';
    const day = new Date();
    p.textContent =day;

    tasks.forEach(userTask => {
        
        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = userTask.completed;

        const label = document.createElement('label');
        label.textContent = userTask.taskText;

        if (userTask.completed) {
            label.classList.add('done');
        }

        checkbox.addEventListener('change', () => {
            userTask.completed = checkbox.checked;
            label.classList.toggle('done', checkbox.checked);
            localStorage.setItem('tasks', JSON.stringify(userTasks));
            applyFilter();
        });
        
        
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.classList.add('edit_btn');
        editBtn.addEventListener('click', () =>{
            //addButton.textContent = 'update'
            currentEditIndex = userTasks.indexOf(userTask);
            input.value = userTask.taskText;
            userTasks.splice(currentEditIndex, 1);
            localStorage.setItem('tasks', JSON.stringify(userTasks));
        })
        
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Remove';
        delBtn.addEventListener('click', () => {
            
            const index = userTasks.indexOf(userTask);
            userTasks.splice(index,1);
            localStorage.setItem('tasks', JSON.stringify(userTasks));
            applyFilter();
        });
    clear_button.addEventListener('click', () => {

    userTasks = userTasks.filter(task => !task.completed);
    localStorage.setItem('tasks', JSON.stringify(userTasks));
    applyFilter();
});




        li.append(checkbox, label, editBtn, delBtn);
        ul.appendChild(li);
    });
}

// FILTER 
function applyFilter() {
    let filteredTasks = userTasks;

    if (currentFilter === 'active') {
        filteredTasks = userTasks.filter(userTask => !userTask.completed);
    }

    if (currentFilter === 'completed') {
        filteredTasks = userTasks.filter(userTask => userTask.completed);
    }

    display(filteredTasks);
}


// FILTER EVENTS
a_all.addEventListener('click', () => {
    currentFilter = 'all';
    applyFilter();
});

a_active.addEventListener('click', () => {
    currentFilter = 'active';
    applyFilter();
});

a_completed.addEventListener('click', () => {
    currentFilter = 'completed';
    applyFilter();
});

// INIT
addButton.addEventListener('click', addTask);
applyFilter();
