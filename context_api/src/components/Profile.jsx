import { useContext } from "react";
import UserContext from "../context/UserContext";

function Profile(){
    const username = useContext(UserContext)

    return(
        <div>
            <h3>Profile Component</h3>
            <h4>Prettiest {username}</h4>
        </div>
    )
}
export default Profile;