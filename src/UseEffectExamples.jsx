import React,{useEffect,useState}from 'react'

const UseEffectExamples = () => {
    const [count,setCount] = useState(0)
    useEffect(()=>{
        console.log("Mounted");
    },[])
    useEffect(()=>{
        console.log("uPDATED");
    },[count])
    useEffect(()=>{
       return (() => console.log("deMounted"));
    },[])


  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setCount(prev=>prev+1)}>+1</button>
        <button onClick={()=>setCount(prev=>prev-1)}>-1</button>
    </div>
  )
}

export default UseEffectExamples