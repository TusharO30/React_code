import React ,{useRef,useState}from 'react'

const UseRefExample = () => {
    const inputELement = useRef();

    const [name,setName] = useState([])
    const button =()=>{
        setName((prev)=>[...prev , inputELement.current.value])
    }
  return (
    <div>
        <input type="text" ref ={inputELement} />
        <button onClick={button}>Click Here</button>
        {name.map((names,index) =>{
            return <h2 key={index}>{names}</h2>
        })}
    </div>
  )
}

export default UseRefExample