let addNewTaskBtn = document.querySelector(".AddNewItem");
let initialColumn = document.querySelector(".todo");
addNewTaskBtn.addEventListener("click", AddNewTask);

function AddNewTask() {
  // creating card
  let cardElement = document.createElement("div");
  cardElement.classList.add("cardElement");
  cardElement.id = "cardElement";

  // create input box
  let taskInputBox = document.createElement("input");
  taskInputBox.classList.add("taskInputBox");

  // create save button
  let saveBtn = document.createElement("button");
  saveBtn.classList.add("Button");
  saveBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i>';

  //edit
  let editBtn = document.createElement("button");
  editBtn.classList.add("Button");
  editBtn.innerText = "Edit";

  // delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.classList.add("Button");
  deleteBtn.innerText = "Delete";

  let taskName = document.createElement("p");
  saveBtn.addEventListener("click", () => {
    taskName.innerText = taskInputBox.value;
    cardElement.replaceChild(taskName, taskInputBox);
    saveBtn.disabled = true;
    editBtn.disabled = false;
  });

  

  cardElement.appendChild(taskInputBox);
  cardElement.appendChild(saveBtn);
  cardElement.appendChild(editBtn);
  cardElement.appendChild(deleteBtn);
  //adding card to Initial to do column
  initialColumn.appendChild(cardElement);
  taskInputBox.focus();

  console.log("click detected");
}
