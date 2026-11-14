const Persons = ({debug, persons, onDelete}) => {
    return ( 
        <div>
            <div>debug: {debug}</div>
            {persons.map((person, index) => (
          <div key={index} >
            {person.name}  {person.number}
            <button onClick={() => onDelete(person.id, person.name)}>
              delete
            </button>
          </div>
        ))}
        </div>
         );
}
 
export default Persons;
