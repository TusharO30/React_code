import React ,{useState} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {addtodo,deleteTodo,deltodo} from "./TodoSlicer"

const TodoUI = () =>{
    const [todoValue,settodoValue] = useState("")
    const updatedtodoValues = useSelector(state=>state.todoReducer.todoitem)
    const dispatch  = useDispatch()
    const handleSubmit = (e) =>{
        e.preventDefault()
        dispatch(addtodo(text))
        setText("")
    }
    return (
        <>
        <form action="">
            <input type="text" className='border-2 border-black border-solid' value={todoValue} onChange={e => settodoValue(e.target.value)} />
            <button type='submit'>Submit</button>
        </form>
        <ul>
            {
                updatedtodoValues.map((item)=>{
                    return(
                        <li key={item.id}>
                        {item.text}
                        <button onClick={deleteTodo(item.id)}>Delete</button>
                    </li>
                    )
                })
            }
        </ul>
        </>
    )
}