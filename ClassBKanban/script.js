let addNewTaskBtn = document.querySelector(".addnewtask");
let toDoColumn = document.querySelector(".todo");
let cardCount = 0;

let allTaskColumn = document.querySelectorAll(".taskcolumn");

for (let i = 0; i < allTaskColumn.length; i++) {
  allTaskColumn[i].addEventListener("dragover", (e) => {
    e.preventDefault();
    allTaskColumn[i].classList.add("drag-over");
  });

  allTaskColumn[i].addEventListener("dragleave", () => {
    allTaskColumn[i].classList.remove("drag-over");
  });

  allTaskColumn[i].addEventListener("drop", (e) => {
    e.preventDefault();
    allTaskColumn[i].classList.remove("drag-over");
    const id = e.dataTransfer.getData("text/plain");
    const draggedCard = document.getElementById(id);
    if (draggedCard) {
      allTaskColumn[i].appendChild(draggedCard);
    }

    for (let j = 0; j < allTaskColumn.length; j++) {
      CountUpdate(allTaskColumn[j]);
    }
  });
}

addNewTaskBtn.addEventListener("click", AddNewTask);

function AddNewTask() {
  // card creation
  let cardElement = document.createElement("div");

  let getTaskColumn = document.querySelector(".taskcolumn");
  let count = getTaskColumn.querySelector(".right");
  count.innerText = "Count : " + cardCount;
  cardElement.classList.add("cardelement");
  cardElement.id = "card" + cardCount;
  cardCount++;
  count.innerText = "Count : " + cardCount;

  // create input field
  let input = document.createElement("input");

  let priorityBtn = document.createElement("button");

  // create save button
  let saveBtn = document.createElement("button");
  saveBtn.innerText = "save";
  saveBtn.disabled = false;

  let taskName = document.createElement("p");

  saveBtn.addEventListener("click", () => {
    taskName.innerText = input.value;
    cardElement.replaceChild(taskName, input);
    saveBtn.disabled = true;
    editBtn.disabled = false;
  });

  // create edit btn
  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.disabled = true;

  editBtn.addEventListener("click", () => {
    input.value = taskName.innerText;
    cardElement.replaceChild(input, taskName);
    saveBtn.disabled = false;
    editBtn.disabled = true;
  });
  // delete btn
  let deleteBtn = document.createElement("button");

  deleteBtn.addEventListener("click", () => {
    let parent = cardElement.parentElement;
    cardElement.remove();
    CountUpdate(parent);
  });
  deleteBtn.innerHTML = '<i class="fa-solid fa-ban"></i> Delete';

  // adding elements to the dom
  cardElement.append(priorityBtn, input, saveBtn, editBtn, deleteBtn);
  toDoColumn.appendChild(cardElement);
  CountUpdate(cardElement.parentElement);

  cardElement.draggable = true;

  cardElement.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", event.currentTarget.id);
  });
}

function CountUpdate(parentElement) {
  let Allcards = parentElement.querySelectorAll(".cardelement");
  let rightElement = parentElement.querySelector(".right");
  rightElement.innerText = "Count : " + Allcards.length;
}
