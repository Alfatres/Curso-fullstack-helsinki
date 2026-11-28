
import { useState, useEffect } from "react";
import axios from "axios";
import Country from "./components/Country";


const App = () => {
  
  const [country, setCountry] = useState([]);
  const [search, setSearch] = useState('');

  
  useEffect(() => {
    console.log('effect')
    const url = 'https://studies.cs.helsinki.fi/restcountries/api/all';
    const request = axios.get(url)

    request.then(response => {
      setCountry(response.data)
    })
    .catch(error => console.error(error));    
  }, []);


const searchCountry = search === ''
  ? country
  : country.filter(countr => countr.name.common.toUpperCase().includes(search.toUpperCase()));


const content = () => {
if (searchCountry.length > 10) {
  return <p>Too many matches, specify another filter</p>
}

if (searchCountry.length > 1 && searchCountry.length <= 10) {
  return(
    <div>
      <ul>
          {searchCountry.map(countr => (
            <li key={countr.name.common} >{countr.name.common}</li>
          ))}
      </ul>
    </div>
  )  
}

if (searchCountry.length === 1) {
  return <Country countr={searchCountry[0]} />
}

if (searchCountry.length !== '' ) {
  return <p>No matches found</p>
}
//si search esta vacio
return null;

};

  
const hadleSearchChange = (event) => {
    setSearch(event.target.value)
  }
  

    return ( 
      <div>
        <h2>Countries</h2>

      <br />

     <div>
      find countries <input onChange={hadleSearchChange} value={search} />
     </div>
     <br />
     {content()}
     
     <br />
         
      </div>
    );
  }
export default App;