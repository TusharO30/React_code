import React,{useRef} from "react";
const UncontrolledComponent = () => {
    const Ref1 = useRef()
    const Ref2 = useRef()
    const Ref3 = useRef()
    const handleSubmit = (e) => {
        alert(`Welcome ${Ref1.current.value} ${Ref2.current.value} ${Ref3.current.value}`);
        
        e.preventDefault();
        // const firstName = Ref1.current.value;
        // const lastName = Ref2.current.value;
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                FirstName: <input type = "text" ref={Ref1}/><br/>
                LastName: <input type = "text" ref={Ref2}/><br/>
                <button type="submit">Submit Form</button>
                select: <select ref={Ref3}>
                    <option value="select">select</option>
                    <option value="saab">Saab</option>
                    <option value="fiat">Fiat</option>
                    <option value="audi">Audi</option>
                </select>
                
            </form>

        </>
    )
}
export default UncontrolledComponent;