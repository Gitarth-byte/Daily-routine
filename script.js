let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.forEach(task => addTaskToList(task));

function addTask() {
    const taskName = document.getElementById('task').value;
    const taskTime = document.getElementById('time').value;
    if(taskName && taskTime) {
        const task = { name: taskName, time: taskTime };
        tasks.push(task);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        addTaskToList(task);
        document.getElementById('task').value = '';
        document.getElementById('time').value = '';
    } else {
        alert("Enter both task and time!");
    }
}

function addTaskToList(task) {
    const li = document.createElement('li');
    li.textContent = `${task.name} at ${task.time}`;
    document.getElementById('taskList').appendChild(li);
}

function checkAlarms() {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0,5);
    tasks.forEach(task => {
        if(task.time === currentTime) {
            alert(`Time for: ${task.name}`);
            document.getElementById('alarmSound').play();
        }
    });
}
setInterval(checkAlarms, 1000);
