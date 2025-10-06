document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");

  function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;
    
    // Botão de OK
    const okBtn = document.createElement("button");
    okBtn.textContent = "✅";
    okBtn.classList.add("ok");
    okBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      taskList.removeChild(li);
    });

    li.appendChild(okBtn);
    taskList.appendChild(li);
    taskInput.value = "";
  }

  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });
});
