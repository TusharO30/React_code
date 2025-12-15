import React , {use, useEffect, useState}from 'react'

const HTTPRequestComp = () => {

    const [posts, setPosts] = useState([]);
    const [resmessage,setresMessage] = useState('')
    const[errMessage,seterrMessage] = useState('')
   useEffect(() => {
     fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res=> res.json())
    .then(data => {
        console.log(data);
        setPosts(data);
    })
   }, []);
  return (
    <div>
        <ul>
            {posts.map((item) => (
                <li key={item.id}>
                    ID: {item.id} <br/>
                    Title: {item.title} <br/>
                    Body: {item.body} <br/><br/>
                </li>

            ))}
        </ul>
    </div>
  )
}

export default HTTPRequestComp