let addNewTaskBtn = document.querySelector(".addnewtask");
let toDoColumn = document.querySelector(".todo");
let cardCount = 0;

addNewTaskBtn.addEventListener("click", AddNewTask);

function AddNewTask() {
  // card creation
  let cardElement = document.createElement("div");

  cardElement.classList.add("cardelement");
  cardElement.classList.add("card" + cardCount);
  cardCount++;

  // create input field
  let input = document.createElement("input");

  let priorityBtn = document.createElement("button");

  // create save button
  let saveBtn = document.createElement("button");
  saveBtn.innerText = "save";

  // create edit btn
  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  // delete btn
  let deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="fa-solid fa-ban"></i> Delete';

  // adding elements to the dom
  cardElement.append(priorityBtn, input, saveBtn, editBtn, deleteBtn);
  toDoColumn.appendChild(cardElement);
}
