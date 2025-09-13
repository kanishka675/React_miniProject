import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';
import WbSunnyRoundedIcon from '@mui/icons-material/WbSunnyRounded';
import ThunderstormRoundedIcon from '@mui/icons-material/ThunderstormRounded';

import './InfoBox.css'
export default function InfoBox({info}){
    let INIT_URL = "https://images.unsplash.com/photo-1604424288891-7f0871867e09?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGF6ZSUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D"
    let HOT_URL = "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D"
    let COlD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D"
    let RAIN_URL = "https://images.unsplash.com/photo-1583054994298-cc68ddaca862?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFpbnklMjB3ZWF0aGVyfGVufDB8fDB8fHww"
    return(
        <div className="infoBox">
            
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80? RAIN_URL : info.temp > 20? HOT_URL : COlD_URL}
        title="Weather"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="span">
          {info.city}
          {info.humidity > 80? <ThunderstormRoundedIcon/> : info.temp > 20? <WbSunnyRoundedIcon/> :  <AcUnitRoundedIcon/> }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         <p>Temperature : {info.temp}&deg;C</p>
         <p>Min Temperature : {info.tempMin}&deg;C</p>
         <p>Max Temperature : {info.tempMax}&deg;C</p>
         <p>Humidity : {info.humidity}</p>
         <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C</p>

        </Typography>
      </CardContent>
      
    </Card>
        </div>
        
    );
    
}