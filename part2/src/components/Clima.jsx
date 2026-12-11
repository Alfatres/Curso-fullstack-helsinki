import axios from "axios";
import { useEffect, useState } from "react";


const Clima = ({capital}) => {
    const [climas, setClimas] = useState(null);

    useEffect(() => {
        const apikey = import.meta.env.VITE_CLIMA_KEY;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${capital}&units=metric&appid=${apikey}`;

        axios
            .get(url)
            .then(response => {
                setClimas(response.data);
            })
            .catch(error => {
                console.error('error fetching time:', error);
                //si la API no es valida
                setClimas(null);    
            });
    }, [capital]);

    if (!climas) {
        return null;
    }

    const iconCode = climas.weather[0].icon;
    const iconUrl = `https://openweathermap.org/imag/wn/${iconCode}@2x.png`;

    return (
        <div>
            <h3>Weather in {capital}</h3>
            <p>Temperature: {climas.main.temp} °C</p>
            <img src={iconUrl} alt="weather icon" />
            <p>wind: {climas.wind.speed} m/s</p>
        </div>
    );
};
 
export default Clima;