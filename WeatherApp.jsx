import { useState } from "react"
import InfoBox from "./infoBox"
import SearchBox from "./SearchBox"
import { blue } from "@mui/material/colors"

export default function WeatherApp(){
    let [Weatherinfo , setWeatherinfo] = useState({
        city : "",
        feelsLike : "",
        temp : "",
        minTemp: "",
        maxTemp:"",
        humidity: "",
        Weather : "",
    })

    let updateInfo =(newInfo) => {
        setWeatherinfo(newInfo);

    }
    return(
        <div >
            <h1 style={{color : "#1976d2"}}>WEATHERLY</h1>
            <SearchBox updateInfo = {updateInfo}/>
             <InfoBox info = {Weatherinfo}/>
            

        </div>
    )
}