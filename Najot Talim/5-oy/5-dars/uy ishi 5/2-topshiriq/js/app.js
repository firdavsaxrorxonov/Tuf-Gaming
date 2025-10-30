// HTML elementlarni olish
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

addButton.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
        const newTask = document.createElement("li");
        newTask.textContent = taskText;
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "O'chirish";
        deleteButton.classList.add("delete");
        deleteButton.addEventListener("click", function () {
            newTask.remove();
        });

        newTask.addEventListener("click", function () {
            newTask.classList.toggle("completed");
        });
        newTask.appendChild(deleteButton);
        taskList.appendChild(newTask);
        taskInput.value = "";
    }
});
