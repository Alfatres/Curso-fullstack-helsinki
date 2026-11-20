
import { useState, useEffect } from "react";
import Filter from "./Filter";
import PersonForm from "./PersonForm";
import Persons from "./Persons";
import personsService from "./services/personsService";
import './index.css'
import MessageExito from "./MessageExito";
import MessageError from "./MessageError";



const App = () => {
  
  const [persons, setPersons] = useState([]);
  const [newName,setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('');
  const [exitoMessage, setExitoMessage] = useState(null);
  const [errorMessage, setErrorMesssage] = useState(null);

  useEffect(() => {
    console.log('effect')
    personsService.getAll()
    .then(data => {
      console.log('promise  fulfilled');
      setPersons(data)  
    })
    .catch(error => console.error(error));
    
  }, []);

  const shwoNotification = (message) => {
    setExitoMessage(message);
    setTimeout(() => {
        setExitoMessage(null);
    }, 2000)
  }

  const showNotificationError = (message) => {
    setErrorMesssage(message);
    setTimeout(() => {
      setErrorMesssage(null)
    }, 2000);
  }

  const addName = (event) => {
    event.preventDefault();
    console.log(event.target);

    const nameUp = newName.toUpperCase()

    if (newNumber.trim() === '') {
      alert('Enter the phone number')
      return;
    }

    const duplicado = persons.find(person => person.name.toUpperCase() === nameUp );
    //const duplicNumber = person.some(person => person.number === newNumber);
    
    if (duplicado) {
      
      const confirmar = window.confirm(`${duplicado.name} is already added to phonebook, 
        replace the old number with a new one?`);

    
      if (confirmar) {
        const updatedNumber = {...duplicado, number: newNumber}

        personsService
        .update(duplicado.id, updatedNumber)
        .then(promise => {
          setPersons(persons.map(p => p.id !== duplicado.id ? p : promise))
          shwoNotification(`update ${duplicado.name}'s number`);
          setNewName('');
          setNewNumber('');
        })
        .catch(error => {
          showNotificationError( `The person '${duplicado.name}' was already deleted from server`);
          setPersons(persons.filter(p => p.id !== duplicado.id));
        })
      }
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
    shwoNotification(`add ${response.name}`)
    setNewName('');
    setNewNumber('');
      console.log(response);
    })
    .catch(error => {
      showNotificationError(`The person '${nameUp}' was already deleted from server`)
    });
  };
  
  const personToShow = filter === ''
  ? persons
  : persons.filter(person => 
      person.name.toUpperCase().includes(filter.toUpperCase())
  );

//*** DELETE */  
  const deletePerson = (id, name) => {

    if (window.confirm(`Delete ${name}?`)) {
      personsService
      .remove(id)
      .then(() => {
        //si el servidor lo borra, lo quitamos del estado con filter
        setPersons(persons.filter(person => person.id !== id ))
      })
      .catch(error => {
        alert( `The person '${name}' was already deleted from server`);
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

     <MessageExito message={exitoMessage}/> 
     <MessageError message={errorMessage} />
     <br />
     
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