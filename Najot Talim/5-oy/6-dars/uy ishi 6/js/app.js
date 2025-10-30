const form = document.getElementById('form');
const input = document.getElementById('input');
const addBtn = document.getElementById('addBtn');
const lists = document.getElementById('lists');
const counter = document.getElementById('counter');
const clearBtn = document.getElementById('clearBtn');

let tasks = JSON.parse(localStorage.getItem('list')) || [];

if (tasks.length) showTasks();

function setTasks() {
    localStorage.setItem('list', JSON.stringify(tasks));
}

function showTasks() {
    lists.innerHTML = '';
    tasks.forEach((element, index) => {
        lists.innerHTML += `<li class="list">${element.text}
        <i class="fa-solid fa-trash" onclick="deleteTask(${index})"></i></li>`;
    });
    counter.textContent = tasks.length;
}

function deleteTask(index) {
    tasks.splice(index, 1);
    setTasks();
    showTasks();
}

addBtn && addBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const todoText = input.value.trim();
    form.reset();
    if (todoText.length) {
        tasks.push({ text: todoText });
        setTasks();
        showTasks();
    } else {
        input.style.borderColor = 'red';
        input.focus();
        document.getElementById('errorText').textContent = 'Please, enter some text...';
        setTimeout(() => {
            document.getElementById('errorText').textContent = '';
        }, 2000);
    }
    if (todoText.length > 0) {
        input.style.borderColor = '#dddddd';
    }
});


clearBtn && clearBtn.addEventListener('click', function () {
    tasks = [];
    setTasks();
    showTasks();
});
