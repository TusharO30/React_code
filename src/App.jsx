import React,{useEffect, useState , useRef} from 'react'
import Header from './assets/component/header';
import Footer from './assets/component/footer';
const App = () => {
  const [color,setColor] = useState('Red')
  const [count,setCount] = useState(0);
  const render = useRef(0)
  useEffect(()=>{
    render.current = render.current+1;
  })
  const innerHtml = useRef();
  const [text,setText] = useState();
  const Show = ()=>{
    console.log(text)
  }

  return (
    <div>
      <h2>this is {color} paragraph</h2>
      <button onClick={()=>{color=='Red'?setColor('Blue'):setColor('Red')}}>change</button>
      <br /><br />
      <button onClick={()=>setCount(count+1)}>+1</button>
      <h2>Count: {count}</h2>
      <button onClick={()=>setCount(count-1)}>-1</button> <br />
      <h2>RenderCount:  {render.current}</h2> <br /><br />
      <input type="text" ref ={innerHtml} onChange={(event) => setText(event.target.value) }/>
      <button onClick={Show}>Click</button>
      <Header></Header>
      <Footer></Footer>
      
    </div>
  )
}

export default App;