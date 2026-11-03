
import { useState } from "react";


const App = () => {

  const [person, setPerson] = useState([
    {name: 'Arto Hellas', number: 424-5972171},
    {name: 'Adrian Rivas',number: 414-6543287},
    {name: 'Sebastian Apostol',number:426-9574536},
    {name: 'Martin Rivas',number:412-9572135},
    {name: 'Leandro Rivas',number:416-5974030}
  ]);

  const [newName,setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  const addName = (event) => {
    event.preventDefault();
    console.log(event.target);

    const duplicado = person.some(person => person.name.toUpperCase() === newName.toUpperCase() );
    //const duplicNumber = person.some(person => person.number === newNumber);
    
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
  
  const personToShow = filter === ''
  ? person
  : person.filter(person => 
      person.name.toUpperCase().includes(filter.toUpperCase())
  );

  const handleNewNameChange = (event) => {
    console.log(event.target.value);
    setNewName(event.target.value.toUpperCase())
  };

  const handleNumberChange = (event) => {
    console.log(event.target.value);
    setNewNumber(event.target.value)
    
  }

  const handleFiterChange = (event) => {
    console.log(event.target.value);
    setFilter(event.target.value)
    
  }
  

    return ( 
      <div>
        <h2>Phonebook</h2>
          <div>
            filter shown with <input 
            value={filter}
            onChange={handleFiterChange} />  
          </div>
        <form onSubmit={addName} >
          
          <div>
            <h2>Add a new</h2>
            name <input 
           value={newName} 
           onChange={handleNewNameChange} />
          </div> <br />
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
        {personToShow.map((person, index) => (
          <div key={index} >
            {person.name}  {person.number}
          </div>
        ))}
      </div>
    );
}
 
export default App;