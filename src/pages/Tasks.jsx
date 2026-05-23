/*
  ===================================================
  Tasks.jsx — Task Management Page (Protected)
  ===================================================
*/

import { useState, useEffect } from 'react';
import QuizModal from '../components/QuizModal';
import './Tasks.css';

function Tasks() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('General');

  // time states
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  // quiz modal state
  const [showQuiz, setShowQuiz] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      priority: priority,
      category: category,
      startTime: startTime,
      endTime: endTime,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
    };

    setTasks([...tasks, newTask]);

    setTitle('');
    setPriority('Medium');
    setCategory('General');
    setStartTime('');
    setEndTime('');
  };

  const toggleComplete = (taskId) => {
    let triggeredQuiz = false;

    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        const isNowCompleted = !task.completed;
        if (isNowCompleted && task.category === 'Exam Prep') {
          triggeredQuiz = true;
        }
        return { ...task, completed: isNowCompleted };
      }
      return task;
    }));

    if (triggeredQuiz) {
      setShowQuiz(true);
    }
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const generateCalendarLink = (task) => {
    if (!task.startTime || !task.endTime) return "#";

    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0].replace(/-/g, '');
    const formattedStart = task.startTime.replace(':', '') + '00';
    const formattedEnd = task.endTime.replace(':', '') + '00';

    const startDateTime = `${formattedDate}T${formattedStart}`;
    const endDateTime = `${formattedDate}T${formattedEnd}`;

    const title = encodeURIComponent(task.title);
    const details = encodeURIComponent(`Category: ${task.category}\nPriority: ${task.priority}\n\nTask added from Student Productivity Portal.`);

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDateTime}/${endDateTime}&details=${details}`;
  };

  const formatDisplayTime = (task) => {
    if (!task.startTime || !task.endTime) return null;
    
    const formatTime = (timeStr) => {
      let [hours, minutes] = timeStr.split(':');
      hours = parseInt(hours);
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      return `${hours}:${minutes} ${ampm}`;
    };

    return `${formatTime(task.startTime)} - ${formatTime(task.endTime)}`;
  };

  const getFilteredTasks = () => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'All' || (filterStatus === 'Completed' && task.completed) || (filterStatus === 'Pending' && !task.completed);
      const matchesPriority = filterPriority === 'All' || task.priority === filterPriority;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="tasks-page page">
      <div className="container">
        <h1 className="page-title">📋 Task Manager</h1>

        <form onSubmit={addTask} className="task-form">
          <div className="task-form-row">
            <input type="text" placeholder="What do you need to do?" value={title} onChange={(e) => setTitle(e.target.value)} className="task-input" />
            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="task-select">
              <option value="High">🔴 High</option>
              <option value="Medium">🟡 Medium</option>
              <option value="Low">🟢 Low</option>
            </select>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="task-select">
              <option value="General">📁 General</option>
              <option value="Study">📚 Study</option>
              <option value="Assignment">📝 Assignment</option>
              <option value="Exam Prep">🎯 Exam Prep</option>
              <option value="Project">💻 Project</option>
            </select>
          </div>

          <div className="task-form-row time-row" style={{ marginTop: '10px' }}>
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="task-input time-input" title="Start Time" />
            <span className="time-separator" style={{ margin: '0 10px' }}>to</span>
            <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="task-input time-input" title="End Time" />
            <button type="submit" className="btn-primary add-btn" style={{ marginLeft: '10px' }}>+ Add Task</button>
          </div>
        </form>

        <div className="task-filters">
          <input type="text" placeholder="🔍 Search tasks..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-input" />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
            <option value="All">All Status</option>
            <option value="Completed">✅ Completed</option>
            <option value="Pending">⏳ Pending</option>
          </select>
          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="filter-select">
            <option value="All">All Priority</option>
            <option value="High">🔴 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
        </div>

        <p className="task-count">Showing {filteredTasks.length} of {tasks.length} tasks</p>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📭</span>
              <p>No tasks found. Add one above!</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className={`task-item ${task.completed ? 'task-completed' : ''}`}>
                <div className="task-left">
                  <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} className="task-checkbox" />
                  <div className="task-details">
                    <p className="task-title">{task.title}</p>
                    <div className="task-meta">
                      <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                      <span className="category-badge">{task.category}</span>
                      <span className="task-date">{task.createdAt}</span>
                      {task.startTime && task.endTime && (
                        <span className="task-time-badge">⏱ {formatDisplayTime(task)}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="task-actions" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  {task.startTime && task.endTime && !task.completed && (
                    <div className="calendar-action" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                      <p className="calendar-hint" style={{ fontSize: '0.75rem', color: 'var(--text-color)', opacity: 0.7, margin: '0 0 4px 0' }}>Add to Google Calendar to enable reminders</p>
                      <a href={generateCalendarLink(task)} target="_blank" rel="noopener noreferrer" className="btn-calendar" title="Add to Google Calendar to enable reminders" style={{ textDecoration: 'none', background: '#4285F4', color: 'white', padding: '6px 12px', borderRadius: '4px', fontSize: '0.85rem' }}>
                        📅 Add to Google Calendar
                      </a>
                    </div>
                  )}
                  <button className="btn-danger" onClick={() => deleteTask(task.id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <QuizModal isOpen={showQuiz} onClose={() => setShowQuiz(false)} />
    </div>
  );
}

export default Tasks;
