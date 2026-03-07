document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const todoList = document.getElementById('todo-tasks');
    const inProgressList = document.getElementById('inprogress-tasks');
    const completedList = document.getElementById('completed-tasks');
    const taskForm = document.getElementById('taskForm');
    const saveTaskBtn = document.getElementById('saveTask');
    const newTaskModal = new bootstrap.Modal(document.getElementById('newTaskModal'));
    const deleteTaskModal = new bootstrap.Modal(document.getElementById('deleteTaskModal'));
    
    // Task counters
    const todoCount = document.getElementById('todo-count');
    const inProgressCount = document.getElementById('inprogress-count');
    const completedCount = document.getElementById('completed-count');
    
    // State
    let tasks = JSON.parse(localStorage.getItem('tasks')) || {
        todo: [],
        inProgress: [],
        completed: []
    };
    
    let currentTaskId = null;
    let taskToDeleteId = null;
    
    // Initialize the app
    function init() {
        loadTasks();
        setupEventListeners();
    }
    
    // Load tasks from state
    function loadTasks() {
        renderTaskList(todoList, tasks.todo, 'todo');
        renderTaskList(inProgressList, tasks.inProgress, 'inProgress');
        renderTaskList(completedList, tasks.completed, 'completed');
        updateCounters();
        setupDragAndDrop();
    }
    
    // Render a single task list
    function renderTaskList(container, tasks, status) {
        if (!container) return;
        
        if (tasks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="far fa-clipboard"></i>
                    <p>No tasks here yet</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = tasks.map(task => `
            <div class="task-item" draggable="true" data-task-id="${task.id}">
                <div class="form-check">
                    <input class="form-check-input task-checkbox" type="checkbox" 
                        ${status === 'completed' ? 'checked' : ''} 
                        data-task-id="${task.id}">
                </div>
                <div class="task-details">
                    <h6 class="task-title">${escapeHtml(task.title)}</h6>
                    ${task.description ? `<div class="task-description">${escapeHtml(task.description)}</div>` : ''}
                    <div class="task-meta">
                        <span class="badge badge-priority-${task.priority || 'medium'}">
                            ${task.priority ? task.priority.charAt(0).toUpperCase() + task.priority.slice(1) : 'Medium'}
                        </span>
                        ${task.dueDate ? `<span><i class="far fa-calendar-alt me-1"></i> ${formatDate(task.dueDate)}</span>` : ''}
                        ${task.labels && task.labels.length > 0 ? 
                            `<span><i class="fas fa-tag me-1"></i> ${task.labels.slice(0, 2).join(', ')}${task.labels.length > 2 ? '...' : ''}</span>` : 
                            ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="btn btn-sm btn-link text-primary p-0 edit-task" data-id="${task.id}">
                        <i class="far fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-link text-danger p-0 delete-task" data-id="${task.id}">
                        <i class="far fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        // Add event listeners to the rendered tasks
        addTaskEventListeners(container, status);
    }
    
    // Add event listeners to task elements
    function addTaskEventListeners(container, status) {
        // Edit task
        container.querySelectorAll('.edit-task').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const taskId = parseInt(btn.dataset.id);
                editTask(taskId, status);
            });
        });
        
        // Delete task
        container.querySelectorAll('.delete-task').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                taskToDeleteId = parseInt(btn.dataset.id);
                deleteTaskModal.show();
            });
        });
        
        // Toggle task status
        container.querySelectorAll('.task-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const taskId = parseInt(this.dataset.taskId);
                const newStatus = this.checked ? 'completed' : 'todo';
                updateTaskStatus(taskId, newStatus);
            });
        });
    }
    
    // Set up all event listeners
    function setupEventListeners() {
        // Save task
        saveTaskBtn.addEventListener('click', saveTask);
        
        // Confirm delete
        document.getElementById('confirmDelete').addEventListener('click', () => {
            if (taskToDeleteId !== null) {
                deleteTask(taskToDeleteId);
                deleteTaskModal.hide();
                taskToDeleteId = null;
            }
        });
        
        // Reset form when modal is closed
        document.getElementById('newTaskModal').addEventListener('hidden.bs.modal', () => {
            taskForm.reset();
            currentTaskId = null;
            document.getElementById('newTaskModalLabel').textContent = 'Add New Task';
            saveTaskBtn.textContent = 'Save Task';
        });
    }
    
    // Save or update a task
    function saveTask() {
        if (!taskForm.checkValidity()) {
            taskForm.reportValidity();
            return;
        }
        
        const task = {
            id: currentTaskId || Date.now(),
            title: document.getElementById('taskTitle').value.trim(),
            description: document.getElementById('taskDescription').value.trim(),
            dueDate: document.getElementById('dueDate').value,
            priority: document.getElementById('taskPriority').value,
            labels: document.getElementById('taskLabels').value 
                ? document.getElementById('taskLabels').value.split(',').map(label => label.trim())
                : [],
            createdAt: currentTaskId ? tasks.todo.concat(tasks.inProgress, tasks.completed)
                .find(t => t.id === currentTaskId)?.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        if (currentTaskId) {
            // Update existing task
            updateTask(task);
        } else {
            // Add new task
            addTask(task);
        }
        
        newTaskModal.hide();
    }
    
    // Add a new task
    function addTask(task) {
        tasks.todo.push(task);
        saveTasks();
        renderTaskList(todoList, tasks.todo, 'todo');
        updateCounters();
    }
    
    // Edit an existing task
    function editTask(taskId, currentStatus) {
        const taskList = tasks[currentStatus] || [];
        const task = taskList.find(t => t.id === taskId);
        
        if (!task) return;
        
        currentTaskId = task.id;
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskDescription').value = task.description || '';
        document.getElementById('dueDate').value = task.dueDate || '';
        document.getElementById('taskPriority').value = task.priority || 'medium';
        document.getElementById('taskLabels').value = task.labels ? task.labels.join(', ') : '';
        
        document.getElementById('newTaskModalLabel').textContent = 'Edit Task';
        saveTaskBtn.textContent = 'Update Task';
        newTaskModal.show();
    }
    
    // Update an existing task
    function updateTask(updatedTask) {
        let found = false;
        
        // Remove from current status
        for (const status in tasks) {
            const index = tasks[status].findIndex(t => t.id === updatedTask.id);
            if (index !== -1) {
                tasks[status].splice(index, 1);
                found = true;
                break;
            }
        }
        
        // Add to todo list (or keep in current status if status wasn't changed)
        tasks.todo.push(updatedTask);
        
        if (found) {
            saveTasks();
            loadTasks();
        }
    }
    
    // Delete a task
    function deleteTask(taskId) {
        let found = false;
        
        for (const status in tasks) {
            const index = tasks[status].findIndex(t => t.id === taskId);
            if (index !== -1) {
                tasks[status].splice(index, 1);
                found = true;
                break;
            }
        }
        
        if (found) {
            saveTasks();
            loadTasks();
        }
    }
    
    // Update task status (e.g., when dragging between lists or toggling completion)
    function updateTaskStatus(taskId, newStatus) {
        let task = null;
        
        // Find and remove task from current status
        for (const status in tasks) {
            const index = tasks[status].findIndex(t => t.id === taskId);
            if (index !== -1) {
                task = tasks[status][index];
                tasks[status].splice(index, 1);
                break;
            }
        }
        
        if (task) {
            // Add to new status
            tasks[newStatus].push(task);
            saveTasks();
            loadTasks();
        }
    }
    
    // Set up drag and drop functionality
    function setupDragAndDrop() {
        const taskItems = document.querySelectorAll('.task-item');
        const taskLists = document.querySelectorAll('.task-list');
        
        let draggedItem = null;
        
        taskItems.forEach(item => {
            item.addEventListener('dragstart', function(e) {
                draggedItem = this;
                this.classList.add('dragging');
                setTimeout(() => this.style.opacity = '0.4', 0);
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', this.dataset.taskId);
            });
            
            item.addEventListener('dragend', function() {
                this.classList.remove('dragging');
                this.style.opacity = '1';
                draggedItem = null;
            });
        });
        
        taskLists.forEach(list => {
            list.addEventListener('dragover', function(e) {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                this.classList.add('drag-over');
            });
            
            list.addEventListener('dragenter', function(e) {
                e.preventDefault();
                this.classList.add('drag-over');
            });
            
            list.addEventListener('dragleave', function() {
                this.classList.remove('drag-over');
            });
            
            list.addEventListener('drop', function(e) {
                e.preventDefault();
                this.classList.remove('drag-over');
                
                if (draggedItem) {
                    const taskId = parseInt(draggedItem.dataset.taskId);
                    const newStatus = this.id.split('-')[0]; // Extract status from ID (todo-tasks -> todo)
                    
                    // Don't do anything if dropped in the same list
                    if (draggedItem.parentElement === this) return;
                    
                    updateTaskStatus(taskId, newStatus);
                }
            });
        });
    }
    
    // Update task counters
    function updateCounters() {
        if (todoCount) todoCount.textContent = tasks.todo.length;
        if (inProgressCount) inProgressCount.textContent = tasks.inProgress.length;
        if (completedCount) completedCount.textContent = tasks.completed.length;
    }
    
    // Save tasks to localStorage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    // Helper function to format date
    function formatDate(dateString) {
        if (!dateString) return '';
        
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
    
    // Helper function to escape HTML
    function escapeHtml(unsafe) {
        if (!unsafe) return '';
        return unsafe
            .toString()
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
    
    // Initialize the app
    init();
});
