import Clima from "./Clima";

const Country = ({countr}) => {
    const language = countr.languages ? Object.values(countr.languages) : [];
    const capitall = countr.capital ? countr.capital[0] : 'N/A';
    return ( 
        <div>

            <div>
                <h1>{countr.name.common}</h1>
            </div> 
            Capital: {capitall}
            <br />
            <br />
            Area: {countr.area} km²
            <br />
            cca3: {countr.cca3}
    
            <h2>Language</h2>


            <ul>
            {language.map(lang => (
                <li key={lang}>
                    {lang}
                </li>
            ))}
            </ul>

            <img
                src={countr.flags.png}
                alt={`flag of ${countr.name.common}`}
                style={{width:'150px'}}
            />

            {capitall && <Clima capital={capitall} />}

        </div>
     );
}
 
export default Country;