import React ,{use, useState}from "react";
const FormValidation = () => {
    const[MyData,setmyData] = useState({
        fname : "",
        lname : "",
       
    });
    const [error, setError] = useState({
        fnameerror : "",
        lnameerror : "",
    });
    const changeData = (e) =>{
        const {name, value} = e.target;
        setmyData({
            ...MyData,
            [name] : value,
        });    
    }
    const handleSubmit = (e) =>{
        let fnameerror = ""
        let lnameerror = ""
        if(!MyData.fname){
            fnameerror = "First Name is required"
        }
        if(!MyData.lname){
            lnameerror = "Last Name is required"
        }
        setError({fnameerror, lnameerror});
        if(fnameerror || lnameerror){
            return;
        }
        if(!fnameerror && !lnameerror){
            alert(`Welcome ${MyData.fname} ${MyData.lname}`);
        }
        e.preventDefault();
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                FirstName: <input type="text" name="fname" value={MyData.fname} onChange={changeData}/><br/>
                <span>{error.fnameerror}</span>
                LastName: <input type="text" name="lname" value={MyData.lname} onChange={changeData}/><br/> 
                <span>{error.lnameerror}</span>
                <button type="submit">Submit Form</button>
            </form>
        </>
    )
}   
export default FormValidation;