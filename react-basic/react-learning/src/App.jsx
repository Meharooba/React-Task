import Students from "./Students"
import Teacher from "./Teacher";
import Course from "./Course";
import { useState } from "react";

function App(){
  const[count,setCount]=useState(0)
  const[show,setShow]=useState(true)
  const[isLoggedIn,setIsLoggedIn]=useState(false)
  const students=["Mehruba" ,"Ashik","Ruby"]
  const student_details=[
    { name:"Mehruba",age:22},
    { name: "Ashik", age: 23 },
    { name: "Ruby", age: 24 }
  ]

  return(
    <div>
      <h1>My React Website!</h1>
       <h2>Student Details</h2>
      
      <Students name="Mehruba" age={22} course="Python" />
      <Students name="Ashik" age={22} course="Java"/>
      <Students name="Ruby" age={24}course="AI"/>

      <Teacher/>
      <Course/>

      <h1>Counter App</h1>
      <h2>{count}</h2>
      <button onClick={()=> setCount(count +1)}>Increase</button>
      <button onClick={()=>setCount(count > 0 ?count - 1: 0)}> Decrease</button>
      <button onClick={()=> setCount(0)}>Reset</button>


    <h1>Conditional Rendering</h1>
    {show && <p>Hello! Welcome to react.</p>}
    <button onClick={()=>setShow(!show)}>{show ? "Hide":"Show"}</button>
   
   
   
    <h1>{isLoggedIn?"Welcome":"Please login"}</h1>
    {isLoggedIn && <p>Welcome Back!</p> }
    {!isLoggedIn && <p>You have logged out successfully! </p>}
    <button onClick={()=>setIsLoggedIn(!isLoggedIn)}> {isLoggedIn? "Logout":"login"}</button>



    <h1>Student List</h1>
    {students.map((name)=> (<p>{name}</p>))}



     <h1>Student List</h1>
     {student_details.map((student_details)=>(
      <div>
        <p>Name:{student_details.name}</p>
        <p>Age:{student_details.age}</p>
      </div>
     ))}

    </div>
  )
}
export default App;