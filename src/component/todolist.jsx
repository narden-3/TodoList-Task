import React, { useState } from 'react';
import './todo.css';

const TodoList = () => {
    // Initial state updated to match the new task structure
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Learn Language',  description: 'Do not shy with speaking'},
        { id: 2, title: 'Learn Front-End', description: 'Enjoy with learning'},
        { id: 3, title: 'Read A Book', description: 'Small steps make different'}
    ]);
    
    const [newTodo, setNewTodo] = useState({ title: '', description: '' });

    const inputChange = (e) => {
        const { name, value } = e.target;
        setNewTodo((prevState) => ({ ...prevState, [name]: value }));
    };

    const formSubmit = (e) => {
        e.preventDefault();
        if (newTodo.title.trim() && newTodo.description.trim()) {
            const newTask = {
                id: Date.now(),
                title: newTodo.title,
                description: newTodo.description,
                completed: false
            };
            setTasks((prevTodos) => [...prevTodos, newTask]);
            setNewTodo({ title: '', description: '' });
        }
    };

    const complete = (id) => {
        setTasks((prevTodos) =>
            prevTodos.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks((prevTodos) => prevTodos.filter((task) => task.id !== id));
    };

    return (
        <div className="App">
            <h1>To Do Tasks</h1>

            <form onSubmit={formSubmit}>
                <input
                    type="text"
                    name="title"
                    value={newTodo.title}
                    placeholder="Title"
                    onChange={inputChange}
                    required
                />
                <input
                    type="text"
                    name="description"
                    value={newTodo.description}
                    placeholder="Description"
                    onChange={inputChange}
                    required
                />
                <button type="submit">Add Task</button>
            </form>

            <ul className='list'>
                {tasks.map((task) => (
                    <li key={task.id} className={task.completed ? 'completed' : ''}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <button onClick={() => complete(task.id)}>
                            {task.completed ? 'Done' : 'Complete'}
                        </button>
                        <button onClick={() => deleteTask(task.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;