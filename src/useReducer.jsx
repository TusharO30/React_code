import React,{useReducer} from 'react'


const  Server = () => {
    const intialstate = {count:0};
    const reducer = (state,action) =>{
        switch(action.type){
            case 'Increase':
                return {count: state.count+1}
            case 'Decrease':
                return {count: state.count-1}
            default:
                return state
            
        }
    }
    const [state,dispatch] = useReducer(reducer,intialstate)
  return (
    <div>
        <h1>{state.count}</h1>
        <button onClick={()=>dispatch({type:'Increase'})}>Increase</button>
        <button onClick={()=>dispatch({type:'Decrease'})}>Decrease</button>
    </div>
  )
}

export default Server