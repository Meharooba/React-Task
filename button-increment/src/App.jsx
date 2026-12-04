import { useState } from "react";
import Toggle from "./Toggle.jsx";
import Loggedin from "./Loggedin.jsx";
import Name from "./Name.jsx";

function App(){
  const[count,setCount]=useState(0)
  // const[name,setName]=useState("")
  // return(
    // <Toggle />
    // <Loggedin />
  //   <Name />

  // )
  return(
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increase</button>
      <button onClick={()=>setCount(count-1)}>Decrease</button>
      <button onClick={()=>setCount(0)}>Reset</button>
    </div> 
  )
  // }



    // <div>
    //   <h2> Hello {name}</h2>
    //   <button onClick={()=>setName("Mehr")}>Set button</button>
    // </div>
// )
}
export default App