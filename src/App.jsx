import { useState } from "react";
import Forms from "./components/Forms";


function App() {
  const [users, setUsers] = useState([
    { name: "Joseph", email: "joseph@email.com" }, 
    { name: "Harry", email: "harry@email.com" }
  ]);

  const addNewUser = (newUser) => { 
    setUsers([...user, newUser])
  }

  

  return (
    <>
      <Forms addUser={addNewUser}/>
    </>
  )
}

export default App;
