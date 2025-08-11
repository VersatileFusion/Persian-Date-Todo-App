// Todo App JavaScript - Enhanced Persian Date Version

class TodoApp {
  constructor() {
    this.todos = [];
    this.allTodos = []; // Store all todos for calendar
    this.todosByDate = {}; // Store todos grouped by date for calendar
    this.filteredTodos = [];
    this.currentFilters = {
      category: "",
      priority: "",
      status: "",
    };
    // Use Iran timezone (UTC+3:30)
    this.currentDate = this.getIranTime();
    this.currentMonth = this.getIranTime();
    this.init();
  }

  init() {
    this.bindEvents();
    this.setDefaultDueDate();
    this.loadTodayTodos();
    this.loadAllTodos();
    
    // Update header Persian date immediately
    this.updateHeaderPersianDate();
    
    // Calendar will be rendered after todos are loaded
  }

  bindEvents() {
    // Form submissions
    document
      .getElementById("addTodoForm")
      .addEventListener("submit", (e) => this.handleAddTodo(e));
    document
      .getElementById("editTodoForm")
      .addEventListener("submit", (e) => this.handleEditTodo(e));

    // Filter changes
    document
      .getElementById("categoryFilter")
      .addEventListener("change", (e) =>
        this.handleFilterChange("category", e.target.value)
      );
    document
      .getElementById("priorityFilter")
      .addEventListener("change", (e) =>
        this.handleFilterChange("priority", e.target.value)
      );
    document
      .getElementById("statusFilter")
      .addEventListener("change", (e) =>
        this.handleFilterChange("status", e.target.value)
      );

    // Clear filters
    document
      .getElementById("clearFilters")
      .addEventListener("click", () => this.clearFilters());

    // Calendar navigation
    document
      .getElementById("prevMonth")
      .addEventListener("click", () => this.previousMonth());
    document
      .getElementById("nextMonth")
      .addEventListener("click", () => this.nextMonth());

    // Back to today button
    document
      .getElementById("backToToday")
      .addEventListener("click", () => this.backToToday());

    // Event delegation for todo action buttons
    document.addEventListener('click', (e) => {
      const button = e.target.closest('[data-action]');
      if (!button) return;

      const action = button.dataset.action;
      console.log('Event delegation - Action:', action, 'Button:', button);
      
      if (action === 'toggle') {
        const todoId = button.dataset.todoId;
        console.log('Toggle button clicked - todoId:', todoId, 'dataset:', button.dataset);
        this.toggleTodoStatus(todoId);
      } else if (action === 'edit') {
        try {
          const todoData = JSON.parse(button.dataset.todo);
          this.editTodo(todoData);
        } catch (error) {
          console.error('Error parsing todo data:', error);
        }
      } else if (action === 'delete') {
        const todoId = button.dataset.todoId;
        this.deleteTodo(todoId);
      }
    });
  }

  // Get current time in Iran timezone (UTC+3:30)
  getIranTime() {
    const now = new Date();
    const iranOffset = 3.5 * 60 * 60 * 1000; // UTC+3:30 in milliseconds
    return new Date(now.getTime() + iranOffset);
  }

  // Enhanced Persian Date Utilities
  getPersianDate(date = new Date()) {
    if (typeof PersianDate !== 'undefined') {
      try {
        return new PersianDate(date);
      } catch (e) {
        console.error('Error creating PersianDate:', e);
        return null;
      }
    }
    return null;
  }

  // Format date with Persian numbers and text
  formatPersianDate(date, format = 'full') {
    const persianDate = this.getPersianDate(date);
    if (!persianDate) {
      return this.formatFallbackDate(date);
    }

    try {
      switch (format) {
        case 'full':
          return persianDate.format('dddd DD MMMM YYYY');
        case 'long':
          return persianDate.format('DD MMMM YYYY');
        case 'medium':
          return persianDate.format('DD MMMM');
        case 'short':
          return persianDate.format('YYYY/MM/DD');
        case 'day':
          return persianDate.format('dddd');
        case 'month':
          return persianDate.format('MMMM');
        case 'year':
          return persianDate.format('YYYY');
        case 'time':
          return persianDate.format('HH:mm');
        case 'datetime':
          return persianDate.format('DD MMMM YYYY HH:mm');
        case 'relative':
          return this.getRelativePersianDate(date);
        default:
          return persianDate.format('DD MMMM YYYY');
      }
    } catch (e) {
      console.error('Error formatting Persian date:', e);
      return this.formatFallbackDate(date);
    }
  }

  // Fallback date formatting when PersianDate is not available
  formatFallbackDate(date) {
    try {
      return date.toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      });
    } catch (e) {
      return date.toLocaleDateString('fa-IR');
    }
  }

  // Get relative Persian date (e.g., "امروز", "دیروز", "فردا")
  getRelativePersianDate(date) {
    const persianDate = this.getPersianDate(date);
    if (!persianDate) return this.formatFallbackDate(date);

    const today = this.getIranTime();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    try {
      if (diffDays === 0) {
        return `امروز ${persianDate.format('DD MMMM')}`;
      } else if (diffDays === 1) {
        return `فردا ${persianDate.format('DD MMMM')}`;
      } else if (diffDays === -1) {
        return `دیروز ${persianDate.format('DD MMMM')}`;
      } else if (diffDays > 1) {
        return `${persianDate.format('dddd DD MMMM')} (${Math.abs(diffDays)} روز دیگر)`;
      } else if (diffDays < -1) {
        return `${persianDate.format('dddd DD MMMM')} (${Math.abs(diffDays)} روز پیش)`;
      }
    } catch (e) {
      console.error('Error getting relative date:', e);
    }

    return persianDate.format('DD MMMM YYYY');
  }

  // Update header Persian date display
  updateHeaderPersianDate() {
    const headerDateElement = document.getElementById('currentPersianDate');
    if (headerDateElement) {
      const today = this.getIranTime();
      const persianFormatted = this.formatPersianDate(today, 'full');
      headerDateElement.textContent = persianFormatted;
    }
  }

  // Update today's header with enhanced Persian date
  updateTodayHeader() {
    let headerText = '<i class="bi bi-list-task ms-2"></i>کارهای امروز';
    const today = this.getIranTime();
    const persianFormatted = this.formatPersianDate(today, 'full');
    
    headerText += `<br><small class="text-muted persian-date">${persianFormatted}</small>`;
    
    document.querySelector('.card-header h5').innerHTML = headerText;
    
    // Update the today header date element
    const todayHeaderDate = document.getElementById('todayHeaderDate');
    if (todayHeaderDate) {
      todayHeaderDate.textContent = `(${this.formatPersianDate(today, 'relative')})`;
    }
    
    // Update stats card Persian date
    const todayPersianDate = document.getElementById('todayPersianDate');
    if (todayPersianDate) {
      todayPersianDate.textContent = this.formatPersianDate(today, 'medium');
    }
  }

  // Convert Gregorian date to Persian date with enhanced formatting
  toPersianDate(date, format = 'short') {
    return this.formatPersianDate(date, format);
  }

  // Convert Persian date string back to Date object
  fromPersianDate(persianDateString) {
    if (typeof PersianDate !== 'undefined') {
      try {
        return new PersianDate(persianDateString).toCalendar('gregorian').toDate();
      } catch (e) {
        console.error('Error converting Persian date:', e);
        return new Date(persianDateString);
      }
    }
    return new Date(persianDateString);
  }

  // Enhanced date input formatting
  setDefaultDueDate() {
    const today = this.getIranTime();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // Set the date input value
    const dueDateInput = document.getElementById("todoDueDate");
    if (dueDateInput) {
      dueDateInput.value = tomorrow.toISOString().split('T')[0];
      
      // Add Persian date display below the input
      this.updateDateInputDisplay(dueDateInput, tomorrow);
    }
  }

  // Update date input display with Persian date
  updateDateInputDisplay(inputElement, date) {
    const container = inputElement.parentElement;
    let displayElement = container.querySelector('.persian-date-display');
    
    if (!displayElement) {
      displayElement = document.createElement('div');
      displayElement.className = 'persian-date-display text-muted small mt-1';
      container.appendChild(displayElement);
    }
    
    const persianDate = this.formatPersianDate(date, 'full');
    displayElement.innerHTML = `<i class="bi bi-calendar-event ms-1"></i>${persianDate}`;
  }

  async loadTodayTodos() {
    try {
      const response = await fetch('/api/todos/today');
      if (response.ok) {
        this.todos = await response.json();
        this.filteredTodos = [...this.todos];
        this.renderTodos();
        this.updateStats();
        this.updateTodayHeader();
      } else {
        this.showAlert('خطا در بارگذاری کارهای امروز', 'danger');
      }
    } catch (error) {
      console.error('Error loading today todos:', error);
      this.showAlert('خطا در بارگذاری کارهای امروز', 'danger');
    }
  }

  async loadAllTodos() {
    try {
      const response = await fetch('/api/todos');
      if (response.ok) {
        this.allTodos = await response.json();
        console.log('Loaded all todos:', this.allTodos.length);
        console.log('Sample todo dates:', this.allTodos.slice(0, 3).map(t => ({
          title: t.title,
          dueDate: t.dueDate,
          dateString: new Date(t.dueDate).toISOString().split('T')[0]
        })));
        
        // Populate todosByDate for calendar
        this.populateTodosByDate();
        
        // Render calendar after todos are loaded
        this.renderCalendar();
      } else {
        console.error('Failed to load all todos');
      }
    } catch (error) {
      console.error('Error loading all todos', error);
    }
  }

  populateTodosByDate() {
    this.todosByDate = {};
    
    this.allTodos.forEach(todo => {
      if (todo.dueDate) {
        const dateString = new Date(todo.dueDate).toISOString().split('T')[0];
        if (!this.todosByDate[dateString]) {
          this.todosByDate[dateString] = [];
        }
        this.todosByDate[dateString].push(todo);
      }
    });
    
    console.log('Populated todosByDate:', Object.keys(this.todosByDate).length, 'dates');
    console.log('Sample dates with todos:', Object.keys(this.todosByDate).slice(0, 5));
  }

  updateTodosByDate(todo, action) {
    if (!todo.dueDate) return;
    
    const dateString = new Date(todo.dueDate).toISOString().split('T')[0];
    
    if (action === 'add') {
      if (!this.todosByDate[dateString]) {
        this.todosByDate[dateString] = [];
      }
      this.todosByDate[dateString].push(todo);
    } else if (action === 'update') {
      // Remove old version if it exists
      if (this.todosByDate[dateString]) {
        const index = this.todosByDate[dateString].findIndex(t => t.id === todo.id);
        if (index !== -1) {
          this.todosByDate[dateString][index] = todo;
        }
      }
    } else if (action === 'delete') {
      if (this.todosByDate[dateString]) {
        this.todosByDate[dateString] = this.todosByDate[dateString].filter(t => t.id !== todo.id);
        if (this.todosByDate[dateString].length === 0) {
          delete this.todosByDate[dateString];
        }
      }
    }
  }

  async handleAddTodo(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const todoData = {
      title: formData.get('title') || document.getElementById('todoTitle').value,
      description: formData.get('description') || document.getElementById('todoDescription').value,
      category: formData.get('category') || document.getElementById('todoCategory').value,
      priority: formData.get('priority') || document.getElementById('todoPriority').value,
      dueDate: formData.get('dueDate') || document.getElementById('todoDueDate').value,
      status: 'pending'
    };

    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(todoData),
      });

      if (response.ok) {
        const newTodo = await response.json();
        this.todos.push(newTodo);
        this.allTodos.push(newTodo);
        this.filteredTodos = [...this.todos];
        
        // Update todosByDate for calendar
        this.updateTodosByDate(newTodo, 'add');
        
        this.renderTodos();
        this.updateStats();
        this.renderCalendar();
        this.resetForm(e.target);
        this.showAlert('کار جدید با موفقیت اضافه شد', 'success');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('addTodoModal'));
        if (modal) modal.hide();
      } else {
        const errorData = await response.json();
        this.showAlert(`خطا در افزودن کار: ${errorData.message || 'خطای نامشخص'}`, 'danger');
      }
    } catch (error) {
      console.error('Error adding todo:', error);
      this.showAlert('خطا در افزودن کار', 'danger');
    }
  }

  async handleEditTodo(e) {
    e.preventDefault();
    const todoId = document.getElementById('editTodoId').value;
    const todoData = {
      title: document.getElementById('editTodoTitle').value,
      description: document.getElementById('editTodoDescription').value,
      category: document.getElementById('editTodoCategory').value,
      priority: document.getElementById('editTodoPriority').value,
      dueDate: document.getElementById('editTodoDueDate').value,
    };

    try {
      const response = await fetch(`/api/todos/${todoId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(todoData),
      });

      if (response.ok) {
        const updatedTodo = await response.json();
        
        // Update in local arrays
        const todoIndex = this.todos.findIndex(t => t.id === todoId);
        if (todoIndex !== -1) {
          this.todos[todoIndex] = updatedTodo;
        }
        
        const allTodoIndex = this.allTodos.findIndex(t => t.id === todoId);
        if (allTodoIndex !== -1) {
          this.allTodos[allTodoIndex] = updatedTodo;
        }
        
        // Update todosByDate for calendar
        this.updateTodosByDate(updatedTodo, 'update');
        
        this.filteredTodos = [...this.todos];
        this.renderTodos();
        this.updateStats();
        this.renderCalendar();
        this.resetForm(e.target);
        this.showAlert('کار با موفقیت به‌روزرسانی شد', 'success');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('editTodoModal'));
        if (modal) modal.hide();
      } else {
        const errorData = await response.json();
        this.showAlert(`خطا در به‌روزرسانی کار: ${errorData.message || 'خطای نامشخص'}`, 'danger');
      }
    } catch (error) {
      console.error('Error updating todo:', error);
      this.showAlert('خطا در به‌روزرسانی کار', 'danger');
    }
  }

  async toggleTodoStatus(todoId) {
    console.log('Toggling todo status for ID:', todoId);
    
    try {
      const todo = this.todos.find(t => t.id === todoId);
      if (!todo) {
        console.error('Todo not found:', todoId);
        this.showAlert('کار یافت نشد', 'danger');
        return;
      }

      const newStatus = todo.status === 'completed' ? 'pending' : 'completed';
      
      console.log('Toggling todo status:', { todoId, currentStatus: todo.status, newStatus });
      
      const response = await fetch(`/api/todos/${todoId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        const updatedTodo = await response.json();
        console.log('Status updated successfully:', updatedTodo);
        
        // Update in local arrays
        todo.status = newStatus;
        
        // Update in allTodos as well
        const allTodo = this.allTodos.find(t => t.id === todoId);
        if (allTodo) {
          allTodo.status = newStatus;
        }
        
        this.filteredTodos = [...this.todos];
        this.renderTodos();
        this.updateStats();
        this.renderCalendar();
        
        const statusText = newStatus === 'completed' ? 'تکمیل شد' : 'در انتظار';
        this.showAlert(`وضعیت کار به "${statusText}" تغییر یافت`, 'success');
      } else {
        const errorData = await response.json();
        console.error('Server error:', errorData);
        this.showAlert(`خطا در تغییر وضعیت کار: ${errorData.message || 'خطای نامشخص'}`, 'danger');
      }
    } catch (error) {
      console.error('Error toggling todo status:', error);
      this.showAlert('خطا در تغییر وضعیت کار', 'danger');
    }
  }

  async deleteTodo(todoId) {
    if (!confirm('آیا مطمئن هستید که می‌خواهید این کار را حذف کنید؟')) {
      return;
    }

    try {
      const response = await fetch(`/api/todos/${todoId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Find the todo before removing it to update todosByDate
        const todoToDelete = this.allTodos.find(t => t.id === todoId);
        
        // Remove from local arrays
        this.todos = this.todos.filter(t => t.id !== todoId);
        this.allTodos = this.allTodos.filter(t => t.id !== todoId);
        this.filteredTodos = [...this.todos];
        
        // Update todosByDate for calendar
        if (todoToDelete) {
          this.updateTodosByDate(todoToDelete, 'delete');
        }
        
        this.renderTodos();
        this.updateStats();
        this.renderCalendar();
        this.showAlert('کار با موفقیت حذف شد', 'success');
      } else {
        this.showAlert('خطا در حذف کار', 'danger');
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      this.showAlert('خطا در حذف کار', 'danger');
    }
  }

  editTodo(todo) {
    document.getElementById('editTodoId').value = todo.id;
    document.getElementById('editTodoTitle').value = todo.title;
    document.getElementById('editTodoDescription').value = todo.description || '';
    document.getElementById('editTodoCategory').value = todo.category;
    document.getElementById('editTodoPriority').value = todo.priority;
    document.getElementById('editTodoDueDate').value = todo.dueDate || '';
    
    // Update Persian date display for edit form
    if (todo.dueDate) {
      const editDueDateInput = document.getElementById('editTodoDueDate');
      this.updateDateInputDisplay(editDueDateInput, new Date(todo.dueDate));
    }
    
    const modal = new bootstrap.Modal(document.getElementById('editTodoModal'));
    modal.show();
  }

  handleFilterChange(filterType, value) {
    this.currentFilters[filterType] = value;
    this.applyFilters();
  }

  applyFilters() {
    this.filteredTodos = this.todos.filter(todo => {
      const categoryMatch = !this.currentFilters.category || todo.category === this.currentFilters.category;
      const priorityMatch = !this.currentFilters.priority || todo.priority === this.currentFilters.priority;
      const statusMatch = !this.currentFilters.status || todo.status === this.currentFilters.status;
      
      return categoryMatch && priorityMatch && statusMatch;
    });
    
    this.renderTodos();
  }

  clearFilters() {
    this.currentFilters = { category: "", priority: "", status: "" };
    document.getElementById('categoryFilter').value = '';
    document.getElementById('priorityFilter').value = '';
    document.getElementById('statusFilter').value = '';
    this.filteredTodos = [...this.todos];
    this.renderTodos();
  }

  renderTodos() {
    const container = document.getElementById('todosContainer');
    
    if (this.filteredTodos.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5 empty-state">
          <i class="bi bi-inbox display-1 text-muted"></i>
          <h5 class="mt-3 text-muted">هیچ کاری یافت نشد</h5>
          <p class="text-muted">کار جدیدی اضافه کنید یا فیلترها را تغییر دهید</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.filteredTodos.map(todo => this.renderTodoItem(todo)).join('');
  }

  renderTodoItem(todo) {
    console.log('Rendering todo item:', todo);
    console.log('Todo ID:', todo.id, 'Todo _id:', todo._id);
    const priorityColor = this.getPriorityColor(todo.priority);
    const dueDateClass = this.getDueDateClass(todo.dueDate);
    const isCompleted = todo.status === 'completed';
    
    // Enhanced due date display with Persian formatting
    let dueDateDisplay = '';
    if (todo.dueDate) {
      const dueDate = new Date(todo.dueDate);
      const persianDueDate = this.formatPersianDate(dueDate, 'relative');
      dueDateDisplay = `<span class="badge bg-info due-date-badge">
        <i class="bi bi-calendar-event ms-1"></i>${persianDueDate}
      </span>`;
    }
    
    return `
      <div class="todo-item card mb-3 ${todo.category} ${todo.priority}-priority ${isCompleted ? 'completed' : ''}" data-id="${todo.id}">
        <div class="card-body">
          <div class="row align-items-center">
            <div class="col-md-8">
              <div class="d-flex align-items-center mb-2">
                <button class="btn btn-sm btn-outline-success me-2 check-button" data-action="toggle" data-todo-id="${todo.id}" title="${isCompleted ? 'بازگرداندن به حالت انتظار' : 'علامت‌گذاری به عنوان تکمیل شده'}">
                  <i class="bi ${isCompleted ? 'bi-arrow-counterclockwise' : 'bi-check-lg'}"></i>
                </button>
                <h6 class="card-title mb-0 ${isCompleted ? 'completed-todo' : ''}">${todo.title}</h6>
              </div>
              ${todo.description ? `<p class="card-text text-muted small mb-2">${todo.description}</p>` : ''}
              <div class="d-flex flex-wrap gap-2">
                <span class="badge ${priorityColor} priority-badge">${this.getPriorityText(todo.priority)}</span>
                <span class="badge bg-secondary category-badge">${this.getCategoryText(todo.category)}</span>
                ${dueDateDisplay}
              </div>
            </div>
            <div class="col-md-4 text-start">
              <div class="todo-actions">
                <button class="btn btn-sm btn-outline-warning me-2" data-action="edit" data-todo='${JSON.stringify(todo).replace(/"/g, '&quot;')}' title="ویرایش">
                  <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" data-action="delete" data-todo-id="${todo.id}" title="حذف">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  getPriorityColor(priority) {
    const colors = {
      high: 'bg-danger',
      medium: 'bg-warning text-dark',
      low: 'bg-secondary'
    };
    return colors[priority] || 'bg-secondary';
  }

  getPriorityText(priority) {
    const texts = {
      high: 'اولویت بالا',
      medium: 'اولویت متوسط',
      low: 'اولویت پایین'
    };
    return texts[priority] || priority;
  }

  getCategoryText(category) {
    const texts = {
      work: 'کار',
      personal: 'شخصی',
      health: 'سلامتی',
      learning: 'یادگیری',
      other: 'سایر'
    };
    return texts[category] || category;
  }

  getDueDateClass(dueDate) {
    if (!dueDate) return '';
    
    const today = this.getIranTime();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'due-date-overdue';
    if (diffDays === 0) return 'due-date-today';
    return 'due-date-upcoming';
  }

  // Enhanced date formatting with Persian support
  formatDate(dateString) {
    if (!dateString) return '';
    
    try {
      const date = new Date(dateString);
      return this.formatPersianDate(date, 'medium');
    } catch (e) {
      console.error('Error formatting date:', e);
      return dateString;
    }
  }

  updateStats() {
    const total = this.todos.length;
    const completed = this.todos.filter(t => t.status === 'completed').length;
    const pending = total - completed;
    const highPriority = this.todos.filter(t => t.priority === 'high').length;
    
    document.getElementById('totalTodos').textContent = total;
    document.getElementById('completedTodos').textContent = completed;
    document.getElementById('pendingTodos').textContent = pending;
    document.getElementById('highPriorityTodos').textContent = highPriority;
  }

  resetForm(form) {
    if (form) form.reset();
    this.setDefaultDueDate();
  }

  showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.remove();
      }
    }, 5000);
  }

  previousMonth() {
    this.currentMonth.setMonth(this.currentMonth.getMonth() - 1);
    this.renderCalendar();
  }

  nextMonth() {
    this.currentMonth.setMonth(this.currentMonth.getMonth() + 1);
    this.renderCalendar();
  }

  // Enhanced calendar rendering with better Persian date formatting
  renderCalendar() {
    const today = new Date();
    const currentMonth = this.currentMonth.getMonth();
    const currentYear = this.currentMonth.getFullYear();

    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);

    startDate.setDate(startDate.getDate() - firstDay.getDay()); // Adjusted to start from Sunday

    // Enhanced Persian month and day names
    const monthNames = [
      'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
      'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];

    const dayNames = [
      'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'
    ];

    // Get current month in Persian
    const currentPersianMonth = monthNames[currentMonth];
    const currentPersianYear = this.getPersianDate(this.currentMonth)?.format('YYYY') || currentYear;

    // Update the current month display
    const currentMonthDisplay = document.getElementById('currentMonthDisplay');
    if (currentMonthDisplay) {
      currentMonthDisplay.textContent = `${currentPersianMonth} ${currentPersianYear}`;
    }

    const calendarHTML = `
      <div class="calendar-wrapper" dir="rtl">
        <div class="calendar-header">
          <button class="btn btn-sm btn-outline-light" onclick="todoApp.previousMonth()">
            <i class="fas fa-chevron-right"></i>
          </button>
          <h4 class="mb-0">
            <span class="persian-month">${currentPersianMonth}</span>
            <span class="persian-year">${currentPersianYear}</span>
          </h4>
          <button class="btn btn-sm btn-outline-light" onclick="todoApp.nextMonth()">
            <i class="fas fa-chevron-left"></i>
          </button>
        </div>
        <div class="calendar-grid">
          <div class="calendar-weekdays">
            ${dayNames.map(day => `<div class="weekday">${day}</div>`).join('')}
          </div>
          <div class="calendar-days">
            ${this.generateCalendarDays(startDate, lastDay, currentMonth, currentYear)}
          </div>
        </div>
      </div>
    `;

    document.getElementById('calendarContainer').innerHTML = calendarHTML;

    const calendarDays = document.querySelectorAll('.calendar-day');
    calendarDays.forEach(day => {
      day.addEventListener('click', (e) => {
        const dateString = day.dataset.date;
        if (dateString) {
          this.viewTodosForDate(dateString);
        }
      });
    });
  }

  // Enhanced calendar day generation with better Persian formatting
  generateCalendarDays(startDate, lastDay, currentMonth, currentYear) {
    let daysHTML = '';
    const currentDate = new Date(startDate);

    console.log('Generating calendar days. todosByDate keys:', Object.keys(this.todosByDate));

    while (currentDate <= lastDay || currentDate.getDay() !== 0) {
      const isCurrentMonth = currentDate.getMonth() === currentMonth;
      const isToday = this.isToday(currentDate);
      const dateString = currentDate.toISOString().split('T')[0];
      const todosForDate = this.getTodosForDate(dateString);

      console.log(`Date: ${dateString}, Todos found: ${todosForDate.length}`);

      let dayClass = 'calendar-day';
      if (isToday) dayClass += ' today';
      if (!isCurrentMonth) dayClass += ' other-month';
      if (todosForDate.length > 0) dayClass += ' has-todos';
      
      // Check if date is overdue
      if (this.isPast(currentDate) && !isToday) {
        dayClass += ' overdue';
      }

      // Get Persian day number
      const persianDate = this.getPersianDate(currentDate);
      const dayNumber = persianDate ? persianDate.format('DD') : currentDate.getDate();

      daysHTML += `
        <div class="${dayClass}" data-date="${dateString}">
          <div class="day-number">${dayNumber}</div>
          ${todosForDate.length > 0 ? `<div class="todo-count">${todosForDate.length}</div>` : ''}
        </div>
      `;

      currentDate.setDate(currentDate.getDate() + 1);
    }

    return daysHTML;
  }

  getTodosForDate(dateString) {
    const todos = this.todosByDate[dateString] || [];
    
    if (todos.length === 0) {
      console.log(`No todos found for ${dateString}. Available dates:`, Object.keys(this.todosByDate));
    } else {
      console.log(`Found ${todos.length} todos for ${dateString}:`, todos.map(t => t.title));
    }
    
    return todos;
  }

  isToday(date) {
    const today = this.getIranTime();
    return date.toDateString() === today.toDateString();
  }

  isPast(date) {
    const today = this.getIranTime();
    return date < today && date.toDateString() !== today.toDateString();
  }

  async viewTodosForDate(dateString) {
    console.log('Viewing todos for date:', dateString);
    
    try {
      // Format the date properly for the API call
      const date = new Date(dateString);
      const formattedDate = date.toISOString().split('T')[0];
      
      console.log('Formatted date for API:', formattedDate);
      
      const response = await fetch(`/api/todos/date/${formattedDate}`);
      console.log('API response status:', response.status);
      
      if (response.ok) {
        const todosForDate = await response.json();
        console.log('Todos for date:', todosForDate);
        
        // Update the todos array to show todos for the selected date
        this.todos = todosForDate;
        this.filteredTodos = [...todosForDate];
        console.log('Updated todos array for date:', formattedDate, 'Todos:', this.todos);
        this.renderTodos();
        
        // Update header to show selected date with enhanced Persian formatting
        let headerText = '<i class="bi bi-list-task ms-2"></i>کارهای ';
        
        const persianFormatted = this.formatPersianDate(date, 'full');
        headerText += persianFormatted;
        
        document.querySelector('.card-header h5').innerHTML = headerText;
        
        // Show back to today button
        document.getElementById('backToToday').style.display = 'block';
        
        // Update stats for selected date
        this.updateStats();
        
        // Clear any active filters when viewing a specific date
        this.clearFilters();
        
        console.log('Successfully loaded todos for date:', formattedDate);
      } else {
        const errorText = await response.text();
        console.error('API error response:', errorText);
        this.showAlert('خطا در بارگذاری کارهای تاریخ انتخاب شده', 'danger');
      }
    } catch (error) {
      console.error('Error loading todos for date:', error);
      this.showAlert('خطا در بارگذاری کارهای تاریخ انتخاب شده', 'danger');
    }
  }

  backToToday() {
    this.currentDate = this.getIranTime();
    this.loadTodayTodos();
    document.getElementById('backToToday').style.display = 'none';
  }
}

// Initialize the app
const todoApp = new TodoApp();

// Add event listeners for date inputs to show Persian dates
document.addEventListener('DOMContentLoaded', function() {
  // Update Persian date display when date inputs change
  const dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(input => {
    input.addEventListener('change', function() {
      if (this.value) {
        todoApp.updateDateInputDisplay(this, new Date(this.value));
      }
    });
  });
  
  // Update header Persian date every minute to keep it current
  setInterval(() => {
    todoApp.updateHeaderPersianDate();
  }, 60000);
  
  // Initial update
  todoApp.updateHeaderPersianDate();
});
