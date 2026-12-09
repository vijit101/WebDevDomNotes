# Kanban Project — Thinking Process & Debugging Notes

A step-by-step log of how this Kanban board was designed, built, and debugged from scratch—capturing the real mental models, DOM gotchas, and design decisions along the way.

---

## 1. Planning & Visual Hierarchy
- **Start with CSS tokens (`:root`)**: Define colors, padding, margins, and border-radius variables upfront so the whole app stays consistent and easy to tweak.
- **Dark-theme contrast layers**: Pure `black` body → slightly lighter columns (`rgb(22, 21, 20)`) → distinct task cards (`antiquewhite` with dark text) so every layer separates cleanly.
- **Build in baby steps**: Get one flow working end-to-end (create card → edit/save → drag → count → delete → priority → filter) before adding extra polish.

---

## 2. Creating, Saving & Editing Cards
- **Mental model**: Creating DOM elements is like spawning prefabs (`document.createElement` + `appendChild`), and closures let inner button handlers (`saveButton`, `editButton`, `deleteButton`) remember the card's own variables without passing references everywhere.
- **State guardrails**:
  - Block empty tasks using `if (taskInputBox.value.trim() === "") return;`.
  - Toggle `.disabled` on `saveButton`, `editButton`, and `priorityDotBtn` so a card is always in one clear mode (editing vs. saved).
- **DOM Gotchas Caught & Fixed**:
  - `querySelector("col1")` looks for a `<col1>` tag—classes need a leading dot (`".col1"`).
  - `<input>` stores user text in `.value`, while `<p>` uses `.innerText` (and `innerText` is safer than `innerHTML` for plain text).
  - `element.remove()` deletes **the element you call it on** (ignoring arguments). To remove a child, call `.remove()` on the child itself or use `parent.removeChild(child)`.
  - `setAttribute("color", "white")` does not style text—use CSS classes or `.style.color`.
  - **Simplification**: `cardElement.append(a, b, c)` appends multiple nodes at once, and `oldEl.replaceWith(newEl)` swaps `<input>` ↔ `<p>` in place without removing and re-adding all buttons.

---

## 3. Scoped Queries & Per-Column Counts
- **Key insight**: `querySelector` and `querySelectorAll` work on **any DOM element**, not just `document`—so `cardParent.querySelector(".right")` and `cardParent.querySelectorAll(".cardElement")` count only the cards inside that specific column.
- **Layout bug caught**: Placing `.todo` on the column heading's `.left` div instead of `.task-column` caused new cards to spawn squeezed inside the title bar and then suddenly stretch to full column width when dragged to another column. Moving `.todo`, `.inprogress`, and `.done` onto `.task-column` fixed both layout and counting.
- **Moving cards updates two columns**: On `drop`, loop over all columns and call `UpdateTaskCount(allColumns[j])` so both the source column and destination column stay accurate.

---

## 4. Drag-and-Drop Lifecycle & Column Highlight
- **HTML5 Drag-and-Drop lifecycle**:
  1. `cardElement.draggable = true` *(required—`<div>`s are not draggable by default, even with a `dragstart` listener)*.
  2. `dragstart`: Store a unique card ID in `e.dataTransfer.setData("text/plain", id)` *(every card needs a unique `id` like `"card" + cardcount`, otherwise `getElementById` always grabs the first card)*.
  3. `dragover` (on columns): **Must call `e.preventDefault()`**—by default, browsers block dropping onto `<div>`s. Adding `.drag-over` here highlights the hovered column.
  4. `dragleave` (on columns): Remove `.drag-over` when the cursor exits the column.
  5. `drop` (on columns): Call `e.preventDefault()`, remove `.drag-over`, guard `if (!draggedElement) return;` (in case non-card text is dropped), and `appendChild(draggedElement)` (which automatically detaches it from its old column).
- **CSS Gotcha**: `:hover` (colon) is a built-in CSS pseudo-class; `:drag-over` does **not** exist. Custom states use a class selector (`.task-column.drag-over`) toggled in JS, and `classList.add(...)` must be inside an event listener—not directly in the setup `for` loop.

---

## 5. Icons & Spacing
- **CDN choice**: A public CDN (`cdnjs`) for Font Awesome Free avoids relying on a personal Font Awesome Kit ID (which can hit view limits or break if deleted). For offline use, download Font Awesome locally or use inline `<svg>`.
- **Icon + text spacing**:
  - HTML collapses regular spaces, and `.append("&nbsp;")` in JS inserts literal text `"&nbsp;"`.
  - Use CSS (`margin`, `gap`, `vertical-align: middle`) instead of HTML/JS space hacks.
  - Setting `.innerText` after `.innerHTML` overwrites any `<i>` icon inside the button—put both icon and text in `.innerHTML`.
- **Selector gotcha**: `document.querySelector("button")` always grabs the *first* `<button>` on the page. Once filter buttons were added to `<nav>` before the Add Task button, a specific class (`.addTaskButton`) was needed.

---

## 6. Deletion, Memory & Keyboard Shortcuts
- **Deleting cards**:
  1. Save `let parentCol = cardElement.parentElement;` **before** removing (`parentElement` becomes `null` after `.remove()`).
  2. Call `cardElement.remove();` — JS Garbage Collection frees detached DOM nodes automatically as long as no JS variable/array still references them. *(Object pooling / virtualized lists are only needed for massive 10,000+ item lists.)*
  3. Call `UpdateTaskCount(parentCol);` **after** `.remove()` so the count reflects the removal.
- **Keyboard shortcuts**:
  - `Ctrl + N` is reserved by browsers (opens a new window and cannot be reliably prevented), so **`Shift + N`** (new task), **`Enter`** (save), and **`Escape`** (`.blur()` to unfocus) work cleanly instead.
  - **Event Bubbling & `e.target.tagName`**: A `keydown` listener on `document` catches events bubbling up from whichever element has focus. Checking `if (e.target.tagName === "INPUT") return;` prevents `Shift + N` from firing while typing a capital `N` in a task box.
  - Calling `e.preventDefault()` on `Shift + N` prevents `"N"` from being typed into the newly auto-focused `taskInputBox`.
  - **UX decision**: Kept inline card creation inside **To Do** instead of a pop-up modal because it felt faster and cleaner.

---

## 7. Priority Tags & Filtering
- **Cycling priority**: Store `const priorities = ["low", "medium", "high"]` and cycle each card's `priorityIdx` with `(priorityIdx + 1) % priorities.length`, swapping CSS classes cleanly.
- **Custom metadata with `data-*`**: Using `data-priority="low"` in HTML and reading `element.dataset.priority` in JS is safer than reading `classList[0]` (which breaks if CSS classes are reordered).
- **Filtering without losing column state**: Single-click a navbar filter dot to show matching cards (`style.display = ""`) and hide others (`style.display = "none"`); double-click (`dblclick`) to reset all cards to visible.

---

## 8. Git Workflow Notes
- **Commit history as a quest log**: Numbering commits (`#1`, `#2`, ...) turns the repo history into a step-by-step learning path.
- **Rewriting local commit messages**: `git rebase -i <base-commit>` with `reword` lets you rename past commits (and `-c commit.cleanup=verbatim` prevents Git from stripping lines starting with `#`). Updating an already-pushed branch requires `git push --force-with-lease`.
- **Why `rebase` exists**: Replaying your feature branch commits on top of the latest `main` keeps project history in one clean, linear line without noisy merge commits.
