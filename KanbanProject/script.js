let newTaskBtn = document.querySelector("button");
newTaskBtn.addEventListener("click", MakeNewTask);

function MakeNewTask() {
  //console.log("click worked");

  let InitalColumn = document.querySelector(".todo");
  let cardElement = document.createElement("div");
  cardElement.classList.add("cardElement");
  let taskInputBox = document.createElement("input");
  taskInputBox.setAttribute("type", "text");
  taskInputBox.id = "taskInputBox";
  taskInputBox.name = "Task Name";
  taskInputBox.placeholder = "Enter the Task";

  let saveButton = document.createElement("button");
  saveButton.classList.add("button");
  saveButton.innerText = "save";
  let editButton = document.createElement("button");
  editButton.classList.add("button");
  editButton.innerText = "Edit";
  editButton.disabled = true;
  let taskPara = document.createElement("p");

  saveButton.addEventListener("click", () => {
    if (taskInputBox.value.trim() === "") return;
    taskPara.innerText = taskInputBox.value;
    taskPara.setAttribute("color", "white");

    cardElement.appendChild(taskPara);

    cardElement.removeChild(taskInputBox);
    cardElement.removeChild(saveButton);
    cardElement.removeChild(editButton);
    cardElement.appendChild(editButton);
    cardElement.appendChild(saveButton);
    saveButton.disabled = true;
    editButton.disabled = false;
  });

  editButton.addEventListener("click", () => {
    taskInputBox.value = taskPara.innerHTML;
    cardElement.removeChild(taskPara);
    cardElement.appendChild(taskInputBox);
    cardElement.removeChild(saveButton);
    cardElement.removeChild(editButton);
    cardElement.appendChild(editButton);
    cardElement.appendChild(saveButton);
    saveButton.disabled = false;
    editButton.disabled = true;
  });

  cardElement.appendChild(taskInputBox);
  cardElement.appendChild(saveButton);
  cardElement.appendChild(editButton);
  InitalColumn.appendChild(cardElement);

  UpdateTaskCount(".todo");
}

function UpdateTaskCount(columnClassName) {
  let SelectedCol = document.querySelector(columnClassName);
  let count = SelectedCol.querySelector(".right");
  let allCards = SelectedCol.querySelectorAll(".cardElement");
  count.innerText = "Count : " + allCards.length;
}
