const priorities = ["low", "medium", "high"];
                    // 0.   // 1.    // 2 

// getting all components needed
let newTaskBtn = document.querySelector(".addTaskButton");
let InitalColumn = document.querySelector(".todo");
let allColumns = document.querySelectorAll(".task-column");
let cardcount = 0;

// added make task to new task button
newTaskBtn.addEventListener("click", MakeNewTask);

// Adding drag events to all columns
for (let i = 0; i < allColumns.length; i++) {
  allColumns[i].addEventListener("dragover", (e) => {
    allColumns[i].classList.add("drag-over");
    // adding to do something when dragged over like say bg change etc. something like hover
    e.preventDefault();
  });

  allColumns[i].addEventListener("drop", (e) => {
    const id = e.dataTransfer.getData("text/plain");
    const draggedElement = document.getElementById(id);
    if (!draggedElement) {
      return;
    }
    allColumns[i].appendChild(draggedElement);

    for (let j = 0; j < allColumns.length; j++) {
      UpdateTaskCount(allColumns[j]);
    }
  });

  allColumns[i].addEventListener("dragleave", (e) => {
    e.preventDefault();
    allColumns[i].classList.remove("drag-over");
  });
}

function MakeNewTask() {
  //console.log("click worked");
  // get the column to add the card to

  //create card
  let cardElement = document.createElement("div");
  cardElement.classList.add("cardElement");
  cardElement.id = "card" + cardcount;
  cardcount++;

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

  //delete button
  let deleteButton = document.createElement("button");
  deleteButton.classList.add("button");
  deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i> delete';

  // priority dot
  let priorityDotBtn = document.createElement("button");
  priorityDotBtn.classList.add("priorityDot");
  let priorityIdx = 0;
  priorityDotBtn.classList.add(priorities[priorityIdx]);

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
    cardElement.removeChild(deleteButton);
    cardElement.appendChild(editButton);
    cardElement.appendChild(saveButton);
    cardElement.appendChild(deleteButton);
    saveButton.disabled = true;
    editButton.disabled = false;
    priorityDotBtn.disabled = true;
  });

  // on click for edit button
  editButton.addEventListener("click", () => {
    taskInputBox.value = taskPara.innerHTML;
    taskPara.replaceWith(taskInputBox);
    saveButton.disabled = false;
    editButton.disabled = true;
    priorityDotBtn.disabled = false;
  });

  deleteButton.addEventListener("click", () => {
    let parentCol = cardElement.parentElement;
    cardElement.remove();
    UpdateTaskCount(parentCol);
  });

  priorityDotBtn.addEventListener("click", () => {
    priorityDotBtn.classList.remove(priorities[priorityIdx]);
    priorityIdx = (priorityIdx + 1) % priorities.length;
    priorityDotBtn.classList.add(priorities[priorityIdx]);
    priorityDotBtn.title = "Priority: " + priorities[priorityIdx];
  });

  cardElement.append(
    priorityDotBtn,
    taskInputBox,
    saveButton,
    editButton,
    deleteButton,
  );
  InitalColumn.appendChild(cardElement);
  taskInputBox.focus();
  cardElement.draggable = true;
  cardElement.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", e.target.id);
    let cardElemParent = cardElement.parentElement;
  });

  UpdateTaskCount(cardElement.parentElement);

  // shortcut for enter and escape
  taskInputBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      saveButton.click();
    } else if (e.key === "Escape") {
      taskInputBox.blur();
    }
  });
}

// new task shortcut
document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  if (e.shiftKey && e.key.toLowerCase() === "n") {
    e.preventDefault();
    MakeNewTask();
  }
});

// all in one shortcut

// document.addEventListener("keydown", (e) => {
//   if (e.target.tagName === "INPUT") {
//     if (e.key === "Enter") {
//       let card = e.target.closest(".cardElement");
//       card.querySelector(".save-btn").click();
//     } else if (e.key === "Escape") {
//       e.target.blur();
//     }
//     return;
//   }

//   if (e.shiftKey && e.key.toLowerCase() === "n") {
//     e.preventDefault();
//     MakeNewTask();
//   }
// });

function UpdateTaskCount(cardParent) {
  let count = cardParent.querySelector(".right");
  let allCards = cardParent.querySelectorAll(".cardElement");
  count.innerText = "Count : " + allCards.length;
}

// Filter cards by priority dot
let allFilterDotbtns = document.querySelectorAll(
  ".filterContainer .priorityDot",
);

for (let i = 0; i < allFilterDotbtns.length; i++) {
  allFilterDotbtns[i].addEventListener("click", () => {
    let selectedPriority = allFilterDotbtns[i].dataset.priority;

    for (let j = 0; j < allFilterDotbtns.length; j++) {
      allFilterDotbtns[j].classList.remove("active");
    }
    allFilterDotbtns[i].classList.add("active");

    let allCards = document.querySelectorAll(".cardElement");
    for (let j = 0; j < allCards.length; j++) {
      let cardDot = allCards[j].querySelector(".priorityDot");
      if (cardDot.classList.contains(selectedPriority)) {
        allCards[j].style.display = "";
      } else {
        allCards[j].style.display = "none";
      }
    }
  });

  allFilterDotbtns[i].addEventListener("dblclick", () => {
    for (let j = 0; j < allFilterDotbtns.length; j++) {
      allFilterDotbtns[j].classList.remove("active");
    }

    let allCards = document.querySelectorAll(".cardElement");
    for (let j = 0; j < allCards.length; j++) {
      allCards[j].style.display = "";
    }
  });
}
