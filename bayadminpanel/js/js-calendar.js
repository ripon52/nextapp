// File: /src/js/calendar.js
class TaskCalendar {
    constructor() {
        this.currentDate = new Date();
        this.tasks = this.loadTasks();
        this.initElements();
        this.initEventListeners();
        this.render();
    }

    initElements() {
        this.elements = {
            calendar: document.querySelector('.calendar'),
            monthYear: document.getElementById('currentMonthYear'),
            prevMonthBtn: document.getElementById('prevMonth'),
            nextMonthBtn: document.getElementById('nextMonth'),
            todayBtn: document.getElementById('todayBtn'),
            calendarDays: document.getElementById('calendarDays'),
            listViewBtn: document.getElementById('listViewBtn'),
            calendarViewBtn: document.getElementById('calendarViewBtn'),
            calendarView: document.getElementById('calendarView'),
            taskListView: document.querySelector('.task-lists-container')
        };
    }

    initEventListeners() {
        this.elements.prevMonthBtn?.addEventListener('click', () => this.changeMonth(-1));
        this.elements.nextMonthBtn?.addEventListener('click', () => this.changeMonth(1));
        this.elements.todayBtn?.addEventListener('click', () => this.goToToday());
        this.elements.listViewBtn?.addEventListener('click', () => this.toggleView('list'));
        this.elements.calendarViewBtn?.addEventListener('click', () => this.toggleView('calendar'));

        // Task click handler (delegated)
        this.elements.calendarDays?.addEventListener('click', (e) => {
            const taskElement = e.target.closest('.calendar-task');
            if (taskElement) {
                const taskId = taskElement.dataset.taskId;
                this.editTask(taskId);
            }
        });
    }

    loadTasks() {
        // Load tasks from localStorage or API
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : {
            todo: [],
            inProgress: [],
            completed: []
        };
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
        this.render();
    }

    render() {
        if (!this.elements.calendar) return;

        this.renderMonthYear();
        this.renderCalendarDays();
        this.updateTaskCounts();
    }

    renderMonthYear() {
        if (!this.elements.monthYear) return;

        const options = { year: 'numeric', month: 'long' };
        this.elements.monthYear.textContent = this.currentDate.toLocaleDateString('en-US', options);
    }

    renderCalendarDays() {
        if (!this.elements.calendarDays) return;

        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();

        let html = '';

        // Previous month's days
        const prevMonthLastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 0).getDate();
        for (let i = startingDay - 1; i >= 0; i--) {
            const date = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, prevMonthLastDay - i);
            html += this.getDayHTML(date, true);
        }

        // Current month's days
        const today = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), i);
            const isToday = date.toDateString() === today.toDateString() &&
                date.getMonth() === today.getMonth() &&
                date.getFullYear() === today.getFullYear();

            html += this.getDayHTML(date, false, isToday);
        }

        // Next month's days
        const daysToAdd = 42 - (daysInMonth + startingDay); // 6 rows x 7 days
        for (let i = 1; i <= daysToAdd; i++) {
            const date = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, i);
            html += this.getDayHTML(date, true);
        }

        this.elements.calendarDays.innerHTML = html;
    }

    getDayHTML(date, isOtherMonth, isToday = false) {
        const day = date.getDate();
        const month = date.getMonth();
        const year = date.getFullYear();

        // Format date as YYYY-MM-DD for comparison
        const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        // Get tasks for this day
        const dayTasks = this.getTasksForDate(date);

        // Format weekday for mobile view
        const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
        const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month];

        let tasksHTML = dayTasks.map(task => `
      <div class="calendar-task ${task.priority ? 'priority-' + task.priority : ''} ${task.status === 'completed' ? 'completed' : ''}" 
           data-task-id="${task.id}">
        <i class="fas ${task.status === 'completed' ? 'fa-check-circle' : 'fa-circle'} me-1"></i>
        ${task.title}
      </div>
    `).join('');

        return `
      <div class="calendar-day ${isOtherMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}"
           data-date="${dateString}"
           data-day="${day}"
           data-month="${monthName}"
           data-weekday="${weekday}">
        <div class="calendar-day-number">${day}</div>
        <div class="calendar-tasks">${tasksHTML}</div>
      </div>
    `;
    }

    getTasksForDate(date) {
        // Format date for comparison
        const dateString = date.toISOString().split('T')[0];

        // Get all tasks
        const allTasks = [...this.tasks.todo, ...this.tasks.inProgress, ...this.tasks.completed];

        // Filter tasks for the given date
        return allTasks.filter(task => {
            if (!task.dueDate) return false;

            const taskDate = new Date(task.dueDate).toISOString().split('T')[0];
            return taskDate === dateString;
        });
    }

    changeMonth(offset) {
        this.currentDate.setMonth(this.currentDate.getMonth() + offset);
        this.render();
    }

    goToToday() {
        this.currentDate = new Date();
        this.render();
    }

    toggleView(view) {
        if (view === 'calendar') {
            this.elements.calendarView?.classList.remove('d-none');
            this.elements.taskListView?.classList.add('d-none');
            this.elements.calendarViewBtn?.classList.add('active');
            this.elements.listViewBtn?.classList.remove('active');
        } else {
            this.elements.calendarView?.classList.add('d-none');
            this.elements.taskListView?.classList.remove('d-none');
            this.elements.listViewBtn?.classList.add('active');
            this.elements.calendarViewBtn?.classList.remove('active');
        }
    }

    editTask(taskId) {
        // Find the task
        const allTasks = [...this.tasks.todo, ...this.tasks.inProgress, ...this.tasks.completed];
        const task = allTasks.find(t => t.id == taskId);

        if (!task) return;

        // Populate the edit form
        const form = document.getElementById('taskForm');
        if (!form) return;

        form.elements['taskId'].value = task.id;
        form.elements['taskTitle'].value = task.title || '';
        form.elements['taskDescription'].value = task.description || '';
        form.elements['dueDate'].value = task.dueDate ? task.dueDate.split('T')[0] : '';
        form.elements['taskPriority'].value = task.priority || 'medium';
        form.elements['taskLabels'].value = task.labels ? task.labels.join(', ') : '';

        // Update UI
        document.getElementById('newTaskModalLabel').textContent = 'Edit Task';
        document.getElementById('saveTask').textContent = 'Update Task';

        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('newTaskModal'));
        modal.show();
    }

    updateTaskCounts() {
        if (this.elements.todoCount) {
            this.elements.todoCount.textContent = this.tasks.todo.length;
        }
        if (this.elements.inProgressCount) {
            this.elements.inProgressCount.textContent = this.tasks.inProgress.length;
        }
        if (this.elements.completedCount) {
            this.elements.completedCount.textContent = this.tasks.completed.length;
        }
    }
}

// Initialize the calendar when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const calendar = new TaskCalendar();

    // Make calendar available globally if needed
    window.taskCalendar = calendar;
});