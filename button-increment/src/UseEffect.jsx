import { useState, useEffect } from "react"
function UseEffect() {
 const [count, setCount] = useState(0)
 useEffect(() => {
 console.log("Effect executed")
 })
 return (
 <div>
 <h1>{count}</h1>
 <button onClick={() => setCount(count + 1)}>
 Increase
 </button>
 </div>
 )
}
export default UseEffect
