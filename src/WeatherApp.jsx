import SearchButton from './SearchButton'
import InfoBox from './infoBox'
import { useState } from 'react';
import "./WeatherApp.css";

export default function WeatherApp(){

    let [weatherInfo, setWeatherInfo] = useState({
        city : "Delhi",
        feels_like: 24.84,
        temp : 25.05,
        tempMin : 25.05,
        tempMax: 25.05,
        humidity: 47,
        weather: "haze",
    });

    let updateWeatherInfo =(newInfo) =>{
        setWeatherInfo(newInfo);
    }

    return(
        <div style={{textAlign: "center"}}>
            <h1><i><b><u>WELCOME TO WEATHER APP</u></b></i></h1>
            <SearchButton updateInfo={updateWeatherInfo}/>
            <InfoBox info= {weatherInfo} />
        </div>
    )
}