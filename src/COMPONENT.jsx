import React, { useState } from "react";
import styles from "./COMPONENT.module.css";

function TODOList() {
  const [tasks, setTasks] = useState([]); 
  const [newTask, setNewTask] = useState(""); 

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {     
      setTasks(t => [...t, newTask]);
      setNewTask("");
    }
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index); 
    setTasks(updatedTasks); 
  }

  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
      setTasks(updatedTasks);
    }
  }

  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index + 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index + 1]];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className={styles["app-container"]}>
      {/* Navbar */}
      <nav className={styles["navbar"]}>
        <div className={styles["nav-content"]}>
          <span className={styles["logo"]}>🚀 TaskFlow</span>
          <span className={styles["task-counter"]}>Tasks: {tasks.length}</span>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className={styles["main-content"]}>
        <div className={styles["todo-card"]}>
          
          <div className={styles["to-do-list"]}>
            <h1>To-Do List</h1>
          </div>

          <div>
            <input 
              type="text"
              placeholder=" Enter a task ... "    
              value={newTask}
              onChange={handleInputChange} 
            />
          </div>

          <div>
            <button className={styles["add-button"]} onClick={addTask}>
              Add
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className={styles["empty-state"]}>
              No tasks added yet. Start by typing above!
            </div>
          ) : (
            <ol>
              {tasks.map((task, index) => (
                <li key={index}>
                  <span className={styles["text"]}>{task}</span>
                  
                  <button 
                    className={styles["delete-button"]}
                    onClick={() => deleteTask(index)}
                  >
                    Delete
                  </button>

                  <button 
                    className={styles["move-button"]}
                    onClick={() => moveTaskUp(index)}
                    disabled={index === 0}
                  >
                    Move Up
                  </button>

                  <button 
                    className={styles["move-button"]}
                    onClick={() => moveTaskDown(index)}
                    disabled={index === tasks.length - 1}
                  >
                    Move Down
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className={styles["footer"]}>
        <small>&copy; 2026 TaskFlow App. Built with React CSS Modules.</small>
      </footer>
    </div>
  );
}

export default TODOList;