import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import "./InfoBox.css";

export default function InfoBox({ info }){

    let HOT_URL = "https://images.unsplash.com/photo-1647716968748-2381f96f1171?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    let COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    let RAINY_URL = "https://images.unsplash.com/photo-1462040700793-fcd2dbc0edf0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return(
        <div className='infoBox'>
            <br></br><br></br><br></br><br></br>
            <Card sx={{ maxWidth: 360 }}>
            <CardMedia
                sx={{ height: 160 }}
                image={info.temp > 15 ? HOT_URL : info.humidity > 80 ? RAINY_URL : COLD_URL}
                title="green iguana"
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {info.city}
                    &nbsp;
                    {info.temp > 15 ?<SunnyIcon/> : info.humidity > 80? <ThunderstormIcon/> : <AcUnitIcon/>}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                    <p> Temperature: {info.temp}&deg;C</p>
                        <p>Humidity: {info.humidity}</p>
                        <p>MinTemp: {info.tempMin}&deg;C</p>
                        <p>MaxTemp: {info.tempMax}&deg;C</p>
                        <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feels_like}&deg;C</p>
                </Typography>
            </CardContent>
            </Card>
        </div>
    )
}