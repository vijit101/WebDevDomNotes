let newTaskBtn = document.querySelector("button");
newTaskBtn.addEventListener("click", MakeNewTask);

function MakeNewTask() {
  //console.log("click worked");
  // get the column to add the card to
  let InitalColumn = document.querySelector(".todo");

  //create card
  let cardElement = document.createElement("div");
  cardElement.classList.add("cardElement");

  // create input box for the task
  let taskInputBox = document.createElement("input");
  taskInputBox.setAttribute("type", "text");
  taskInputBox.id = "taskInputBox";
  taskInputBox.name = "Task Name";
  taskInputBox.placeholder = "Enter the Task";

  // save button
  let saveButton = document.createElement("button");
  saveButton.classList.add("button");
  saveButton.innerText = "save";

  // edit button
  let editButton = document.createElement("button");
  editButton.classList.add("button");
  editButton.innerText = "Edit";
  editButton.disabled = true;

  // para
  let taskPara = document.createElement("p");

  // on click logic for save button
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

  // on click for edit button
  editButton.addEventListener("click", () => {
    taskInputBox.value = taskPara.innerHTML;
    taskPara.replaceWith(taskInputBox);
    saveButton.disabled = false;
    editButton.disabled = true;
  });

  cardElement.append(taskInputBox, saveButton, editButton);
  InitalColumn.appendChild(cardElement);

  UpdateTaskCount(".todo");
}

function UpdateTaskCount(columnClassName) {
  let SelectedCol = document.querySelector(columnClassName);
  let count = SelectedCol.querySelector(".right");
  let allCards = SelectedCol.querySelectorAll(".cardElement");
  count.innerText = "Count : " + allCards.length;
}
