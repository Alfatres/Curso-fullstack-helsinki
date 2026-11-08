
import { useState, useEffect } from "react";
import axios from 'axios'
import Note from './components/Note'


const App = () => {

  /*const [person, setPerson] = useState([
    {name: 'Arto Hellas', number: 424-5972171, id: 1},
     { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ]);

  const [newName,setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')*/
  
  const [persons, setPersons] = useState([]);
  const [newName,setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('');

  useEffect(() => {
    console.log('effect')
    axios.get('http://localhost:3001/persons')
    .then(response => {
      console.log('promise  fulfilled');
      setPersons(response.data)  
    })
    .catch(error => console.error(error));
    
  }, []);
  
  //console.log("render", persons.length, 'note');
  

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

    setPerson([...persons, nameObject]);
    setNewName('');
    setNewNumber('');
  }
  
  const personToShow = filter === ''
  ? persons
  : persons.filter(person => 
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