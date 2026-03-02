// ============================================================
// 🔄 DYNAMIC LIST BUILDER — Loops + DOM Activity
// ============================================================
//
// WHAT YOU ALREADY KNOW:
//   ✅ Variables (let, const)
//   ✅ Functions
//   ✅ Template literals (`Hello ${name}`)
//   ✅ querySelector & addEventListener
//   ✅ Comparison & logical operators
//   ✅ if/else & switch
//   ✅ Loop syntax (for, while, for...of) ← from Day 1 notes
//
// YOUR MISSION:
//   Complete TODOs 1–8 (required) and 9–10 (bonus).
//   Each feature uses a DIFFERENT loop type.
//   Pattern: Select → Listen → Loop → Render
//

// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 1: Task List (for loop)                     ║
// ║  TODOs 1–3                                           ║
// ╚══════════════════════════════════════════════════════╝

// This array will store all the tasks the user adds.
const tasks = [];

const taskInput = document.querySelector("#task-Input");
const addTaskBtn = document.querySelector("#add-Task-Btn");
const taskList = document.querySelector("#task-list");
const clearTasksBtn = document.querySelector("#clear-tasks-btn");

// This function re-renders the ENTIRE task list using a for loop.
// It gets called every time a task is added or cleared.
function renderTasks() {

    let html = "";
    for (let i = 0; i < taskList.length; i++) {
        html += `<div class="list-item">
            <span><span class="num">${i + 1}.</span> ${tasks[i]}</span>
            </div>`
    }
    taskList.innerHTML = html;
    if (tasks.length === 0) {
        taskList.innerHTML = '<span class="placeholder">Your tasks will appear here...</span>';
    }
}
addTaskBtn.addEventListener("click", () => {
    const task = taskInput.value;
    if (task !== "") {
        tasks.push(task);
        taskInput.value = "";
        renderTasks();
    }
})

clearTasksBtn.addEventListener("click", () => {
    tasks.length = 0;
    renderTasks();
})

// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 2: Countdown Generator (while loop)         ║
// ║  TODOs 4–5                                           ║
// ╚══════════════════════════════════════════════════════╝
const countdownInput = document.querySelector("#countdown-input");
const countdownBtn = document.querySelector("#countdown-btn");
const countdownDisplay = document.querySelector("#countdown-display");

countdownBtn.addEventListener("click", () => {
    let num = Number(countdownInput.value);
    let html = "";
    html += `<div class="countdown-grid">`
    while (num > 1) {
        if (num > 10){
            color = "var(--purple)";
        }else if (num > 5){
            color = "var(--blue";
        }else if (num > 3){
            color = "var(--yellow)";
        }else color = "var(--red)";
        html += `<div class="countdown-tile" style="background:${color}; color:var(--bg);">${num}</div>`;
        num--;
    }
    html += `</div>`;
    countdownDisplay.innerHTML = html;
})

// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 3: Student Roster (for...of)                ║
// ║  TODOs 6–8                                           ║
// ╚══════════════════════════════════════════════════════╝

const students = ["Jeff", "Vianne", "Isabelle", "Gaetan", "Beck", "Alice"];

const loadRosterBtn = document.querySelector("#load-roster-btn");
const rosterDisplay = document.querySelector("#roster-display");

loadRosterBtn.addEventListener("click", () => {
    let html = "";
    html += '<div class="roster-grid">';
    for (const student of students) {
        const initial = student[0];
        const colors = ["var(--accent)", "var(--purple)", "var(--yellow)", "var(--red)", "var(--blue)"];
        const colorIndex = student.charCodeAt(0) % colors.length;
        const bgColor = colors[colorIndex];

        html += `<div class="roster-card">
            <div class="avatar" style="background:${bgColor}; color:var(--bg);">${initial}</div>
            <div class="name">${student}</div>
            <div class="role">Student</div>
            </div>`
    }
    html += `</div>`;
    rosterDisplay.innerHTML = html;
})

// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 4 — BONUS: Filtered Emoji Gallery (forEach) ║
// ║  TODOs 9–10                                          ║
// ╚══════════════════════════════════════════════════════╝
const items = [
{ emoji: "🍕", name: "Pizza", category: "food" },
{ emoji: "🍔", name: "Burger", category: "food" },
{ emoji: "🌮", name: "Taco", category: "food" },
{ emoji: "🐶", name: "Dog", category: "animal" },
{ emoji: "🐱", name: "Cat", category: "animal" },
{ emoji: "🐸", name: "Frog", category: "animal" },
{ emoji: "⚽", name: "Soccer", category: "sport" },
{ emoji: "🏀", name: "Basketball", category: "sport" },
{ emoji: "🏈", name: "Football", category: "sport" },
];


const galleryDisplay = document.querySelector("#gallery-display");
const filterBtns = document.querySelectorAll(".filter-btn");

// This function renders the gallery, filtered by category.
function renderGallery(filter) {
    let html = "";
    html += `<div class="roster-grid">`;
    items.forEach(function(item) {
        if (filter === "all" || item.category === filter) {
            html += `<div class="roster-card">
                        <div style="font-size:2rem; margin-bottom:0.5rem;">${item.emoji}</div>
                        <div class="name">${item.name}</div>
                        <div class="name">${item.name}</div>
                        <div class="role">${item.category}</div>
                         </div>`;
        }
    })
    html += `</div>`;
    galleryDisplay.innerHTML = html;

}

// This code handles the filter button clicks — already done for you!
filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Remove "active" class from all buttons
        filterBtns.forEach(function (b) {
            b.classList.remove("active");
        });
        // Add "active" to the clicked button
        btn.classList.add("active");
        // Get the filter value from the data-filter attribute
        const filter = btn.getAttribute("data-filter");
        // Render the gallery with the selected filter
        renderGallery(filter);
    });
});

// Show all items when the page first loads
// (Will only work after you complete TODOs 9–10)
// renderGallery("all");