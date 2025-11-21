// ===== Task Class =====
class Task {
    constructor(title, category, urgency, importance, id = Date.now()) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.urgency = urgency;
        this.importance = importance;
        this.priorityScore = this.calculatePriorityScore();
        this.createdAt = new Date().toISOString();
    }

    calculatePriorityScore() {
        return Math.round((this.urgency * 0.5) + (this.importance * 0.5));
    }

    getPriorityLevel() {
        if (this.priorityScore >= 70) return 'high';
        if (this.priorityScore >= 40) return 'medium';
        return 'low';
    }

    getPriorityLabel() {
        const level = this.getPriorityLevel();
        return level.charAt(0).toUpperCase() + level.slice(1);
    }
}

// ===== Task Manager Class =====
class TaskManager {
    constructor() {
        this.tasks = [];
        this.sortMode = 'priority'; // 'priority', 'newest', 'manual'
        this.dragScrollInterval = null;
        this.loadFromStorage();
        this.initializeEventListeners();
        this.render();
    }

    // Storage Methods
    loadFromStorage() {
        try {
            const stored = localStorage.getItem('priorityTasks');
            const sortMode = localStorage.getItem('sortMode');
            if (stored) {
                const data = JSON.parse(stored);
                this.tasks = data.map(t => new Task(t.title, t.category, t.urgency, t.importance, t.id));
            }
            if (sortMode) {
                this.sortMode = sortMode;
            }
        } catch (error) {
            console.error('Error loading tasks:', error);
        }
    }

    saveToStorage() {
        try {
            localStorage.setItem('priorityTasks', JSON.stringify(this.tasks));
            localStorage.setItem('sortMode', this.sortMode);
        } catch (error) {
            console.error('Error saving tasks:', error);
        }
    }

    // Task CRUD Operations
    addTask(title, category, urgency, importance) {
        const task = new Task(title, category, urgency, importance);
        this.tasks.push(task);
        this.saveToStorage();
        this.render();
        this.showNotification('Task added successfully! 🎉');
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveToStorage();
        this.render();
        this.showNotification('Task deleted', 'warning');
    }

    // Sorting Methods
    getSortedTasks() {
        if (this.sortMode === 'priority') {
            return [...this.tasks].sort((a, b) => b.priorityScore - a.priorityScore);
        } else if (this.sortMode === 'newest') {
            return [...this.tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } else {
            // Manual order - return as is
            return [...this.tasks];
        }
    }

    setSortMode(mode) {
        this.sortMode = mode;
        this.saveToStorage();
        this.render();

        const modeNames = {
            'priority': 'Priority',
            'newest': 'Newest First',
            'manual': 'Manual Order'
        };
        this.showNotification(`Sorted by ${modeNames[mode]} 📊`);
    }

    getStats() {
        return {
            total: this.tasks.length,
            high: this.tasks.filter(t => t.getPriorityLevel() === 'high').length,
            medium: this.tasks.filter(t => t.getPriorityLevel() === 'medium').length,
            low: this.tasks.filter(t => t.getPriorityLevel() === 'low').length
        };
    }

    // Event Listeners
    initializeEventListeners() {
        // Form submission
        const form = document.getElementById('taskForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });

        // Slider updates
        const urgencySlider = document.getElementById('urgencySlider');
        const importanceSlider = document.getElementById('importanceSlider');

        urgencySlider.addEventListener('input', () => this.updatePreview());
        importanceSlider.addEventListener('input', () => this.updatePreview());

        // Sort dropdown
        const sortSelect = document.getElementById('sortSelect');
        sortSelect.value = this.sortMode;
        sortSelect.addEventListener('change', (e) => {
            this.setSortMode(e.target.value);
        });
    }

    handleFormSubmit() {
        const title = document.getElementById('taskTitle').value.trim();
        const category = document.getElementById('taskCategory').value;
        const urgency = parseInt(document.getElementById('urgencySlider').value);
        const importance = parseInt(document.getElementById('importanceSlider').value);

        if (title) {
            this.addTask(title, category, urgency, importance);
            this.resetForm();
        }
    }

    resetForm() {
        document.getElementById('taskForm').reset();
        document.getElementById('urgencySlider').value = 50;
        document.getElementById('importanceSlider').value = 50;
        this.updatePreview();
    }

    updatePreview() {
        const urgency = parseInt(document.getElementById('urgencySlider').value);
        const importance = parseInt(document.getElementById('importanceSlider').value);
        const score = Math.round((urgency * 0.5) + (importance * 0.5));

        document.getElementById('urgencyValue').textContent = urgency;
        document.getElementById('importanceValue').textContent = importance;
        document.getElementById('previewScore').textContent = score;

        const badge = document.getElementById('previewBadge');
        let level, label;
        if (score >= 70) {
            level = 'high';
            label = 'High';
        } else if (score >= 40) {
            level = 'medium';
            label = 'Medium';
        } else {
            level = 'low';
            label = 'Low';
        }

        badge.textContent = label;
        badge.className = `preview-badge ${level}`;
        badge.style.background = getComputedStyle(document.documentElement)
            .getPropertyValue(`--priority-${level}`);
    }

    // Rendering Methods
    render() {
        this.renderTaskList();
        this.renderStats();
        this.renderChart();
    }

    renderTaskList() {
        const taskList = document.getElementById('taskList');
        const sortedTasks = this.getSortedTasks();

        if (sortedTasks.length === 0) {
            taskList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <h3>No tasks yet</h3>
                    <p>Add your first task to get started!</p>
                </div>
            `;
            return;
        }

        taskList.innerHTML = sortedTasks.map(task => `
            <div class="task-card" data-id="${task.id}" draggable="true">
                <div class="task-header">
                    <div class="task-title-group">
                        <div class="task-title">${this.escapeHtml(task.title)}</div>
                        <div class="task-category">${task.category}</div>
                    </div>
                    <div class="task-priority">
                        <div class="priority-score">${task.priorityScore}</div>
                        <div class="priority-badge ${task.getPriorityLevel()}">${task.getPriorityLabel()}</div>
                    </div>
                </div>
                <div class="task-metrics">
                    <div class="metric">
                        <div class="metric-label">Urgency</div>
                        <div class="metric-value">${task.urgency}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Importance</div>
                        <div class="metric-value">${task.importance}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Created</div>
                        <div class="metric-value">${this.formatDate(task.createdAt)}</div>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="btn-icon btn-delete" onclick="taskManager.deleteTask(${task.id})" title="Delete task">
                        🗑️
                    </button>
                </div>
            </div>
        `).join('');

        // Initialize drag-and-drop
        this.initializeDragAndDrop();
    }

    // Drag and Drop Methods with Auto-Scroll
    initializeDragAndDrop() {
        const taskCards = document.querySelectorAll('.task-card');

        taskCards.forEach(card => {
            card.addEventListener('dragstart', (e) => this.handleDragStart(e));
            card.addEventListener('dragend', (e) => this.handleDragEnd(e));
            card.addEventListener('dragover', (e) => this.handleDragOver(e));
            card.addEventListener('drop', (e) => this.handleDrop(e));
            card.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        });
    }

    handleDragStart(e) {
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.innerHTML);
        e.dataTransfer.setData('taskId', e.target.dataset.id);

        // Start auto-scroll
        this.startAutoScroll(e);
    }

    handleDragEnd(e) {
        e.target.classList.remove('dragging');
        document.querySelectorAll('.task-card').forEach(card => {
            card.classList.remove('drag-over');
        });

        // Stop auto-scroll
        this.stopAutoScroll();
    }

    handleDragOver(e) {
        if (e.preventDefault) {
            e.preventDefault();
        }
        e.dataTransfer.dropEffect = 'move';

        const draggingCard = document.querySelector('.dragging');
        if (draggingCard && e.target.closest('.task-card') !== draggingCard) {
            e.target.closest('.task-card')?.classList.add('drag-over');
        }

        // Update auto-scroll based on mouse position
        this.updateAutoScroll(e);

        return false;
    }

    handleDragLeave(e) {
        e.target.closest('.task-card')?.classList.remove('drag-over');
    }

    handleDrop(e) {
        if (e.stopPropagation) {
            e.stopPropagation();
        }

        const draggedId = parseInt(e.dataTransfer.getData('taskId'));
        const targetCard = e.target.closest('.task-card');

        if (targetCard) {
            const targetId = parseInt(targetCard.dataset.id);

            if (draggedId !== targetId) {
                this.reorderTasks(draggedId, targetId);
            }
        }

        return false;
    }

    reorderTasks(draggedId, targetId) {
        const draggedIndex = this.tasks.findIndex(t => t.id === draggedId);
        const targetIndex = this.tasks.findIndex(t => t.id === targetId);

        if (draggedIndex !== -1 && targetIndex !== -1) {
            // Remove dragged task and insert at target position
            const [draggedTask] = this.tasks.splice(draggedIndex, 1);
            this.tasks.splice(targetIndex, 0, draggedTask);

            // Switch to manual mode when user manually reorders
            if (this.sortMode !== 'manual') {
                this.sortMode = 'manual';
                document.getElementById('sortSelect').value = 'manual';
                this.showNotification('Switched to Manual Order 🔄');
            }

            this.saveToStorage();
            this.render();
        }
    }

    // Auto-Scroll Methods
    startAutoScroll(e) {
        this.lastDragEvent = e;
        if (!this.dragScrollInterval) {
            this.dragScrollInterval = setInterval(() => {
                this.performAutoScroll();
            }, 50);
        }
    }

    stopAutoScroll() {
        if (this.dragScrollInterval) {
            clearInterval(this.dragScrollInterval);
            this.dragScrollInterval = null;
        }
        this.lastDragEvent = null;
    }

    updateAutoScroll(e) {
        this.lastDragEvent = e;
    }

    performAutoScroll() {
        if (!this.lastDragEvent) return;

        const scrollSpeed = 5; // Reduced for more controlled scrolling
        const scrollZone = 100; // pixels from edge to trigger scroll
        const viewportHeight = window.innerHeight;
        const mouseY = this.lastDragEvent.clientY;

        // Scroll up
        if (mouseY < scrollZone) {
            const intensity = 1 - (mouseY / scrollZone);
            window.scrollBy(0, -scrollSpeed * (1 + intensity * 0.5));
        }
        // Scroll down
        else if (mouseY > viewportHeight - scrollZone) {
            const intensity = (mouseY - (viewportHeight - scrollZone)) / scrollZone;
            window.scrollBy(0, scrollSpeed * (1 + intensity * 0.5));
        }
    }

    renderStats() {
        const stats = this.getStats();
        document.getElementById('totalTasks').textContent = stats.total;
        document.getElementById('highPriorityCount').textContent = stats.high;
    }

    renderChart() {
        const canvas = document.getElementById('priorityChart');
        const ctx = canvas.getContext('2d');
        const stats = this.getStats();

        // Set canvas size
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const data = [
            { label: 'High', value: stats.high, color: '#ef4444' },
            { label: 'Medium', value: stats.medium, color: '#f59e0b' },
            { label: 'Low', value: stats.low, color: '#10b981' }
        ];

        const maxValue = Math.max(...data.map(d => d.value), 1);
        const barWidth = canvas.width / (data.length * 2);
        const barSpacing = barWidth;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw bars
        data.forEach((item, index) => {
            const barHeight = (item.value / maxValue) * (canvas.height * 0.7);
            const x = (index * 2 + 0.5) * barWidth;
            const y = canvas.height - barHeight - 40;

            // Draw bar
            ctx.fillStyle = item.color;
            ctx.fillRect(x, y, barWidth, barHeight);

            // Draw value
            ctx.fillStyle = '#e5e7eb';
            ctx.font = 'bold 16px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(item.value, x + barWidth / 2, y - 10);

            // Draw label
            ctx.fillStyle = '#9ca3af';
            ctx.font = '14px Inter';
            ctx.fillText(item.label, x + barWidth / 2, canvas.height - 15);
        });
    }

    // Utility Methods
    formatDate(isoString) {
        const date = new Date(isoString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString();
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showNotification(message, type = 'success') {
        // Simple console notification for now
        console.log(`[${type.toUpperCase()}] ${message}`);
    }
}

// Initialize app
const taskManager = new TaskManager();
