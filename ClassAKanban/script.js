let addNewTaskBtn = document.querySelector(".AddNewItem");




let initialColumn = document.querySelector(".todo");

let taskColumn = document.querySelector(".taskColumn");
let AllTaskColumn = document.querySelectorAll(".taskColumn");
let cardCount = 0;
addNewTaskBtn.addEventListener("click", AddNewTask);

for (let i = 0; i < AllTaskColumn.length; i++) {
  AllTaskColumn[i].addEventListener("dragover", (event) => {
    // Required: Prevent default behavior to allow dropping
    AllTaskColumn[i].classList.add("drag-over");
    event.preventDefault();
  });

  AllTaskColumn[i].addEventListener("drop", (event) => {
    event.preventDefault();

    // Retrieve the dragged element and move it into the drop zone
    const itemId = event.dataTransfer.getData("text/plain");
    const draggedElement = document.getElementById(itemId);
    AllTaskColumn[i].appendChild(draggedElement);

    for (let j = 0; j < AllTaskColumn.length; j++) {
      updateCount(AllTaskColumn[j]);
    }
  });

  AllTaskColumn[i].addEventListener("dragleave", (event) => {
    // Remove visual highlights when the dragged item leaves
    AllTaskColumn[i].classList.remove("drag-over");
  });
}

function AddNewTask() {
  // creating card
  cardCount++;
  let cardElement = document.createElement("div");
  cardElement.classList.add("cardElement");
  cardElement.id = "cardElement" + cardCount;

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

  editBtn.addEventListener("click", () => {
    taskInputBox.value = taskName.innerText;
    cardElement.replaceChild(taskInputBox, taskName);
    saveBtn.disabled = false;
    editBtn.disabled = true;
    taskInputBox.focus();
  });

  deleteBtn.addEventListener("click", () => {
    let parentEntity = cardElement.parentElement;
    cardElement.remove();
    updateCount(parentEntity.parentElement);
  });

  cardElement.appendChild(taskInputBox);
  cardElement.appendChild(saveBtn);
  cardElement.appendChild(editBtn);
  cardElement.appendChild(deleteBtn);
  //adding card to Initial to do column
  initialColumn.appendChild(cardElement);

  let cardDaPyo = cardElement.parentElement;
  updateCount(cardDaPyo);
  taskInputBox.focus();

  cardElement.draggable = true;
  cardElement.addEventListener("dragstart", (event) => {
    // Store the element's ID to retrieve it upon drop
    event.dataTransfer.setData("text/plain", event.target.id);
  });

  document.body.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      // Prevent default form submission if inside a <form>
      event.preventDefault();

      saveBtn.click();
    }
  });
}

function updateCount(CardParent) {
  let countRight = CardParent.querySelector(".right");
  let allCards = CardParent.querySelectorAll(".cardElement");
  countRight.innerText = "Count : " + allCards.length;
}
