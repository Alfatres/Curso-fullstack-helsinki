
import { useState, useEffect } from "react";
import Filter from "./Filter";
import PersonForm from "./PersonForm";
import Persons from "./Persons";
import personsService from "./services/personsService";


const App = () => {
  
  const [persons, setPersons] = useState([]);
  const [newName,setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('');

  useEffect(() => {
    console.log('effect')
    personsService.getAll()
    .then(data => {
      console.log('promise  fulfilled');
      setPersons(data)  
    })
    .catch(error => console.error(error));
    
  }, []);
  

  const addName = (event) => {
    event.preventDefault();
    console.log(event.target);

    const nameUp = newName.toUpperCase

    const duplicado = persons.some(person => person.name.toUpperCase() === newName.toUpperCase() );
    //const duplicNumber = person.some(person => person.number === newNumber);
    
    if (duplicado) {
      alert(`${nameUp} is already added to phonebook`);
      setNewName('')
      return;
    }
    
    const nameObject = {
      name: nameUp,
      number: newNumber     
    }

    personsService
    .create(nameObject)
    .then(response => {
    setPersons(persons.concat(response));
    setNewName('');
    setNewNumber('');
      console.log(response);
    })
    .catch(error => {
      alert(`the persons '${persons.content}' was already deleted from server`);      
    });
  };
  
  const personToShow = filter === ''
  ? persons
  : persons.filter(person => 
      person.name.toUpperCase().includes(filter.toUpperCase())
  );

  const deletePerson = (id, name) => {

    if (window.confirm(`Delete ${name}?`)) {
      personsService
      .remove(id)
      .then(() => {
        //si el servidor lo borra, lo quitamos del estado con filter
        setPersons(persons.filter(person => person.id !== id ))
      })
      .catch(error => {
        alert(`The person '${name}' was already deleted from server`);
        //Lo quitamos del estado aunque falle
        setPersons(persons.filter(person => person.id !== id));
      });
    }
  }

  const handleNewNameChange = (event) => {
    console.log(event.target.value);
    setNewName(event.target.value)
  };

  const handleNewNumberChange = (event) => {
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
     
         <Filter 
          value={filter}
          onChange={handleFiterChange} />  

          <h3>Add a new</h3>

        <PersonForm
         onSubmit={addName}
         newName={newName} 
         handleNameChange={handleNewNameChange}
         newNumber={newNumber}
         handleNumberChange={handleNewNumberChange}
         />

         <h3>Numbers</h3>

        <Persons
        debug={newName}
        persons={personToShow}
        onDelete={deletePerson}
        />

      </div>
    );
}
 
export default App;