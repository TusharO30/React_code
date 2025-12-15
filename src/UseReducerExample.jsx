import React,{useReducer} from 'react'

const UseReducerExample = () => {

    const initalState = {count:0};
    const reducer =(state,action)=>{
        switch(action.type){
            case 'INCREMENT':
                return {count: state.count+1}
            case 'DECREMENT':
                return {count:state.count-1}
            case 'INPUT':
                return {count:action.payload}
            case 'RESET':
                return initalState
            default:
                return state
        } 
    }
    const [number,functionDispatch]=useReducer(reducer,initalState)
  return (
    <div>
        <h1>{number.count}</h1>
        <button onClick={()=>functionDispatch({type:'INCREMENT'})}>INCREMENT</button>
        <button onClick={()=>functionDispatch({type:'DECREMENT'})}>DECEREMENT</button>
        <button onClick={()=>functionDispatch({type:'RESET'})}>RESET</button>
        <input type="text" value={number.count} onChange={(e)=>functionDispatch({type:'INPUT',payload:Number(e.target.value)})} />
    </div>
  )
}

export default UseReducerExample