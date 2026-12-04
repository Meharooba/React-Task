import UserContext from "./context/UserContext";
import Navbar from "./components/Navbar";


function App(){
  const username = "Lilly";

  return (
    <UserContext.Provider value ={username}>
      <div>
        <Navbar/>
        <h1>Oh lillies those are my fav..!</h1>
        
      </div>
    </UserContext.Provider>
  );
}
export default App;
