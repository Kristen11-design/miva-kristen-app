function addTask(){
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const taskText = document.getElementById("taskInput").value.trim();

  if(!date || !time || taskText === ""){
    alert("Fill everything");
    return;
  }

  const taskList = document.getElementById("taskList");

  const task = document.createElement("div");
  task.classList.add("task");

  task.innerHTML = `
    <div class="task-info">
      <strong>${taskText}</strong><br>
      <small>${date} | ${time}</small>
    </div>

    <div class="actions">
      <button onclick="markGood(this)">✅</button>
      <button onclick="markBad(this)">❌</button>
      <button class="delete" onclick="deleteTask(this)">X</button>
    </div>
  `;

  taskList.appendChild(task);

  // reset
  document.getElementById("date").value = "";
  document.getElementById("time").value = "";
  document.getElementById("taskInput").value = "";
}

function markGood(btn){
  const task = btn.parentElement.parentElement;
  task.classList.remove("bad");
  task.classList.add("good");
}

function markBad(btn){
  const task = btn.parentElement.parentElement;
  task.classList.remove("good");
  task.classList.add("bad");
}

function deleteTask(btn){
  btn.parentElement.parentElement.remove();
}