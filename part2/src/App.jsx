
import { useState } from "react";


const App = () => {

  const [person, setPerson] = useState([
    {name: 'Arto Hellas',
     number: 424-5972171
    }
  ]);

  const [newName,setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const addName = (event) => {
    event.preventDefault();
    console.log(event.target);

    const duplicado = person.some(person => person.name.toUpperCase() === newName.toUpperCase() );
    const duplicNumber = person.some(person => person.number === newNumber);
    
    if (duplicado) {
      alert(`${newName} is already added to phonebook`);
      setNewName('')
      return;
    }
    
    const nameObject = {
      name: newName,
      number: newNumber      
    }

    setPerson([...person, nameObject]);
    setNewName('');
    setNewNumber('');
  }
  

  const handleNewNameChange = (event) => {
    console.log(event.target.value);
    setNewName(event.target.value.toUpperCase())
  };

  const handleNumberChange = (event) => {
    console.log(event.target.value);
    setNewNumber(event.target.value)
    
  }
  

    return ( 
      <div>
        <h2>Phonebook</h2>
        <form onSubmit={addName} >
          <div>
            name <input 
           value={newName} 
           onChange={handleNewNameChange} />
          </div>
          <div>
            number <input 
            value={newNumber}
            onChange={handleNumberChange} />
          </div>
          <div>
            <button type="submit" >add</button>
          </div>
        </form>
        <div>debug: {newName}</div>
        <h2>Numbers</h2>
        {person.map((person, index) => (
          <div key={index} >
            {person.name}  {person.number}
          </div>
        ))}
      </div>
    );
}
 
export default App;