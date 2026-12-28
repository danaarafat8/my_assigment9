function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value;

    if (task === "") {
        alert("write your first todo");
        return;
    }

    let li = document.createElement("li");

    li.textContent = task;

    li.onclick = function() {
        li.style.textDecoration = "line-through";
    };

    let deleteButton = document.createElement("button");

    deleteButton.textContent = "delet";

    deleteButton.onclick = function(event) {
        event.stopPropagation();
        li.remove();
    };

    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}