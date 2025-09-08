import React from 'react'
import "./Main.scss"
export default function Main() {
  return (
    <div>
        <div>
            Code a todo list<input type="checkbox" />
            <i className="fa-solid fa-trash"></i>   
            <br />
            Learn React Typescript <input type="checkbox" />
            <i className="fa-solid fa-trash"></i> 
     
        </div>
        <div>
            Move done items at the end ? <input type="checkbox" />
        </div>
    </div>
  )
}
