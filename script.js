class toDoApp {
    constructor() {
        this.tasks = [];
        this.inp = document.querySelector('#taskInput');
        this.dateInp = document.querySelector('#dateInput');
        this.list = document.querySelector('#taskList');
        this.search = document.querySelector('#searchInput');

        document.querySelector('#addButton').onclick = () => this.add();
        this.inp.onkeypress = e => e.key === 'Enter' && this.add();
        this.search.oninput = () => this.draw();

        const inputString = localStorage.getItem('tasks');
        if (inputString) this.tasks = JSON.parse(inputString);
        this.draw();
    }

    save() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    add() {
        const t = this.inp.value.trim();
        const d = this.dateInp.value;

        if (t.length < 3 || t.length > 255) {
            alert('Zadanie musi miec od 3 do 255 znakow');
            return;
        }

        this.tasks.push({ text: t, date: d, completed: false });
        this.inp.value = '';
        this.dateInp.value = '';
        this.save();
        this.draw();
    }

    draw() {
        this.list.innerHTML = '';
        const stringInput = this.search.value.toLowerCase();
        const filtered = stringInput ? this.tasks.filter(t => t.text.toLowerCase().includes(stringInput)) : this.tasks;

        filtered.forEach(task => {
            const i = this.tasks.indexOf(task);
            const li = document.createElement('li');
            if (task.completed) li.classList.add('completed');

            if (task.editing) {
                const div = document.createElement('div');
                div.className = 'edit-container';

                const input1 = document.createElement('input');
                input1.type = 'text';
                input1.className = 'edit-text-input';
                input1.value = task.text;

                const input2 = document.createElement('input');
                input2.type = 'date';
                input2.className = 'edit-date-input';
                input2.value = task.date;

                const saveButton = document.createElement('button');
                saveButton.className = 'save-btn';
                saveButton.textContent = 'save';
                saveButton.onclick = () => {
                    const txt = input1.value.trim();
                    if (txt.length < 3 || txt.length > 255) {
                        alert('Zadanie musi miec od 3 do 255 znakow');
                        return;
                    }
                    this.tasks[i].text = txt;
                    this.tasks[i].date = input2.value;
                    this.tasks[i].editing = false;
                    this.save();
                    this.draw();
                };

                const cancelButton = document.createElement('button');
                cancelButton.className = 'cancel-btn';
                cancelButton.textContent = 'cancel';
                cancelButton.onclick = () => {
                    this.tasks[i].editing = false;
                    this.draw();
                };

                div.appendChild(input1);
                div.appendChild(input2);
                li.appendChild(div);
                li.appendChild(saveButton);
                li.appendChild(cancelButton);
            } else {
                const span = document.createElement('span');
                span.className = 'task-text';
                span.innerHTML = stringInput ? task.text.replace(new RegExp(`(${stringInput})`, 'gi'), '<mark>$1</mark>') : task.text;
                span.onclick = () => {
                    this.tasks[i].completed = !this.tasks[i].completed;
                    this.save();
                    this.draw();
                };

                const dateSpan = document.createElement('span');
                dateSpan.className = 'task-date';
                dateSpan.textContent = task.date;

                const editBtn = document.createElement('button');
                editBtn.className = 'edit-btn';
                editBtn.textContent = 'edit';
                editBtn.onclick = () => {
                    this.tasks[i].editing = true;
                    this.draw();
                };

                const delBtn = document.createElement('button');
                delBtn.className = 'delete-btn';
                delBtn.textContent = 'delete';
                delBtn.onclick = () => {
                    if (confirm('Usunac zadanie?')) {
                        this.tasks.splice(i, 1);
                        this.save();
                        this.draw();
                    }
                };

                li.appendChild(span);
                li.appendChild(dateSpan);
                li.appendChild(editBtn);
                li.appendChild(delBtn);
            }

            this.list.appendChild(li);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => new toDoApp());


