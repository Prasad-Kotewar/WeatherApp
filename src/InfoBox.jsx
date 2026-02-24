
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import SevereColdIcon from "@mui/icons-material/SevereCold";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const HOT_URL =
    "https://media.istockphoto.com/id/824800468/photo/sun-on-blue-sky-with-clouds.webp?a=1&b=1&s=612x612&w=0&k=20&c=Slo8PLbmJmONDCBRazEkAwLj1LEqLb8AGmG82uyW0uI=";

  const COLD_URL =
    "https://images.unsplash.com/photo-1706107640494-547937ce39fb?w=600&auto=format&fit=crop&q=60";

  const RAIN_URL =
    "https://plus.unsplash.com/premium_photo-1667143327560-ac86c2b8afa6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA3fHxSQUlOJTIwc2t5fGVufDB8fDB8fHww";
    

  const weatherIcon =
    info.humidity > 80 ? (
      <ThunderstormIcon color="primary" />
    ) : info.temp > 20 ? (
      <WbSunnyIcon color="warning" />
    ) : (
      <SevereColdIcon color="info" />
    );

  const weatherImage =
    info.humidity > 70 ? RAIN_URL : info.temp > 20 ? HOT_URL : COLD_URL;

  return (
    <div className="infoBox">
      <Card className="weather-card">
        <CardMedia
          image={weatherImage}
          title="weather"
          className="weather-image"
        />

        <CardContent>
          <Typography variant="h5" className="city-title">
            {info.city} {weatherIcon}
          </Typography>

          <div className="weather-details">
            <div>
              <span>Temp</span>
              <strong>{info.temp}°C</strong>
            </div>
            <div>
              <span>Humidity</span>
              <strong>{info.humidity}%</strong>
            </div>
            <div>
              <span>Min</span>
              <strong>{info.tempMin}°C</strong>
            </div>
            <div>
              <span>Max</span>
              <strong>{info.tempMax}°C</strong>
            </div>
          </div>

          <Typography variant="body2" className="weather-desc">
            {info.weather} • Feels like {info.feelslike}°C
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}