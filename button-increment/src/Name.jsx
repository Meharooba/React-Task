import { useState } from "react";

function Name(){
    const[name,setName]=useState("");
    const[message,setMessage]=useState("");

    function handlesubmit(){
        setMessage("Hello " + name);
    }

    return(
        // <div>
        //     <h1>Welcome..!</h1>
        //     <input type="text" 
        //     placeholder="Enter your name"
        //     value={name}
        //     onChange={(e) => setName(e.target.value)}
            
        //     />
        //     <p>Hello {name}</p>
        // </div>



        <div>
            <input 
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br />
            <button onClick={handlesubmit}>
                Submit
            </button>
            <p>{message}</p>
        </div>
    )
}
export default Name