import React from 'react'

const Task = (props) => {
    const {text, done} = props
  return (
    <li>
      <span>Task Title</span>
      <button>done</button>
      {done ? <button>Cancle</button> : <button>Finish</button>}
    </li>
  )
}

export default Task;