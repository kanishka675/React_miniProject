import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [City,setCity] = useState("");
    const Api_URl = "https://api.openweathermap.org/data/2.5/weather";
    const Api_Key = "490f8b4de7f2f66b365948fa03037a2d";

    let getWeatherInfo = async () => {
        let response = await fetch(
            `${Api_URl}?q=${City}&appid=${Api_Key}&units=metric`
        );
        let jsonResponse = await response.json();
        console.log(jsonResponse);

        let result = {
        city : City,
        temp : jsonResponse.main.temp,
        tempMin : jsonResponse.main.temp_min,
        tempMax : jsonResponse.main.temp_max,
        humidity : jsonResponse.main.humidity,
        feelsLike : jsonResponse.main.feels_like,
        weather : jsonResponse.weather[0].description,

    };
     console.log(result);
     return result;

    }

    let inputChangeHandler = (event) =>{
        setCity(event.target.value);
    }

    let submitHandler = async (event) => {
        event.preventDefault();
        console.log(City);
        setCity("");
       let newInfo = await getWeatherInfo();
       updateInfo(newInfo);

    }
    return(
        <div>
             <form onSubmit={submitHandler}>
                <TextField id="city" label="City name" variant="outlined" required value={City} onChange={inputChangeHandler}/>
             <br /> <br />
               <Button variant="contained" type='submit' > SEARCH
             </Button>
             
             </form>
            
        </div>
    );

}