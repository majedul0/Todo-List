import { useState } from "react";
import "./todolist.css";

function TodoList() {
    let [todo,settodos] = useState(["Task 1", "Task 2"]);
    let [newtask, setnewtask] = useState("");
    let addtask = () => {
        settodos([...todo, newtask]);
        setnewtask("");
    }

    return (
        <div className="todo-container">
            <h1 className="todo-header">Todo List</h1>
            <div className="todo-input-group">
                <input 
                    style={{color:'black'}}
                    type="text" 
                    className="todo-input"
                    placeholder="Enter the Task to Add on List" 
                    value={newtask}
                    onChange={(e) => setnewtask(e.target.value)}
                />
                <button className="btn-add" onClick={addtask}>Add Task</button>
            </div>
            <hr className="todo-divider" />
            <div className="todo-section">
                <h3 className="todo-section-title">Sample Tasks</h3>
                <ul className="todo-list">
                    <li className="todo-item">
                        <span className="todo-item-text">Sample Task 1</span>
                        <div className="todo-item-actions">
                            <button className="btn-complete">Task complete</button>
                            <button className="btn-delete">Delete</button>
                        </div>
                    </li>
                    <li className="todo-item">
                        <span className="todo-item-text">Sample Task 2</span>
                        <div className="todo-item-actions">
                            <button className="btn-complete">Task complete</button>
                            <button className="btn-delete">Delete</button>
                        </div>
                    </li>
                </ul>
            </div>
            <div className="todo-section">
                <h3 className="todo-section-title">Tasks to Do</h3>
                <ul className="todo-list">
                    {todo.map((item, index) => (
                        <li key={index} className="todo-item">
                            <span className="todo-item-text">{item}</span>
                            <div className="todo-item-actions">
                                <button className="btn-complete">Task complete</button>
                                <button className="btn-delete">Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
export default TodoList;