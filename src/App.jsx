import { useState } from 'react'
import './component/todo.css';
import TodoList from './component/todolist'
import Task from './component/task'

function App() {

  return (
    <>
      <main>
        <TodoList />
      </main>
    </>
  )
}

export default App
