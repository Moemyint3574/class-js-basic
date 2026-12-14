// practice02
console.log('practice02 ready');

// exercise01
const fontSwitcher = document.getElementById('font-switcher');

fontSwitcher.addEventListener('click', (e) => {
    const targetBtn = e.target.closest('.font-btn');
    if (!targetBtn) {
        return
    }
    console.log('クリックされたボタン', targetBtn);
});

// exercise02
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value;
    if (taskText === '') {
        return;
    }

    taskList.innerHTML += `<li class="task-item">
                    <span class="task-title">${taskText}</span>
                    <button type="button" class="done-btn">完了</button>
                </li>`;

    taskInput.value = '';

    // console.log(taskList.innerHTML);
    // console.log(taskText);
    // input ka nay typing lote lite dk text twy ka console mr twr pww dr
});

taskList.addEventListener('click', (e) => {
    const doneBtn = e.target.closest('.done-btn');
    if (!doneBtn) {
        return
    }

    const taskItem = doneBtn.closest('.task-item');
    taskItem.classList.toggle('is-done');

    if (taskItem.classList.contains('is-done')) {
        doneBtn.textContent = '戻す';
    } else {
        doneBtn.textContent = '完了';
    }
});
