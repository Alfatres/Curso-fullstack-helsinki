
import { use } from "react";
import { useState } from "react";


const App = () => {

  const [person, setPerson] = useState([
    {name: 'Arto Hellas'}
  ]);

  const [newName,setNewName] = useState('')

  const addName = (event) => {
    event.preventDefault();
    console.log(event.target);

    const duplicado = person.some(person => person.name.toUpperCase() === newName.toUpperCase() );
    
    if (duplicado) {
      alert(`${newName} is already added to phonebook`);
      return;
    }
    
    const nameObject = {
      name: newName      
    }

    setPerson([...person, nameObject]);
    setNewName('');}
  

  const handleNewNameChange = (event) => {
    console.log(event.target.value);
    setNewName(event.target.value)
  };
  

    return ( 
      <div>
        <h2>Phonebook</h2>
        <form onSubmit={addName} >
          <div>
            <input 
           value={newName} 
           onChange={handleNewNameChange} />
          </div>
          <div>
            <button type="submit" >add</button>
          </div>
        </form>
        <div>debug: {newName}</div>
        <h2>Numbers</h2>
        {person.map((person, index) => (
          <div key={index} >
            {person.name}
          </div>
        ))}
      </div>
    );
}
 
export default App;