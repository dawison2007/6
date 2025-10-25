document.getElementById("addTaskBtn").addEventListener("click", addTask);

function addTask() {
  const name = document.getElementById("taskName").value.trim();
  const description = document.getElementById("taskDescription").value.trim();
  const date = document.getElementById("taskDate").value;

  if (!name || !description || !date) {
    alert("Por favor, completa todos los campos antes de agregar una tarea.");
    return;
  }

  const taskList = document.getElementById("taskList");

  // Crear el contenedor de la tarea
  const taskItem = document.createElement("div");
  taskItem.classList.add("task-item");

  // Encabezado de la tarea
  const taskHeader = document.createElement("div");
  taskHeader.classList.add("task-header");

  const taskTitle = document.createElement("h3");
  taskTitle.textContent = name;

  const taskDate = document.createElement("span");
  taskDate.textContent = `📆 ${date}`;
  taskDate.classList.add("task-date");

  taskHeader.appendChild(taskTitle);
  taskHeader.appendChild(taskDate);

  // Descripción
  const taskDesc = document.createElement("p");
  taskDesc.textContent = description;
  taskDesc.classList.add("task-desc");

  // Botón eliminar
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = () => taskItem.remove();

  // Agregar al contenedor
  taskItem.appendChild(taskHeader);
  taskItem.appendChild(taskDesc);
  taskItem.appendChild(deleteBtn);

  // Añadir a la lista
  taskList.appendChild(taskItem);

  // Limpiar campos
  document.getElementById("taskName").value = "";
  document.getElementById("taskDescription").value = "";
  document.getElementById("taskDate").value = "";
}
