import React from 'react'
import { TodoItem } from './Todoitem'

export const Todos = (props) => {
  let myStyle={
    minHeight:"70vh"
  }
  return (
    <div class="container my-3" style={myStyle}>
        <h3 className="my-3">Todos List</h3>
   {  /*  props.todos*/}
   {props.todos.length===0?"no todo to display":
   props.todos.map((todo)=>{
return(<>
 <TodoItem todo={todo} key={todo.sno} onDelete={props.onDelete}/><hr></hr>
 </>)
   })
   }
{
/* <TodoItem todo={props.todos[0]}/> */}
    </div>
  )
}
