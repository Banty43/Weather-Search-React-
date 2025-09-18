/// src/Info.js
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";

const Info = ({ info }) => {
  const { temp, humidity, weather } = info;
  let imageUrl = "";

  if (temp < 15) {
    imageUrl = "https://images.unsplash.com/photo-1547036967-23d11aacaee0"; // Snowy
  } else if (temp >= 30 && humidity < 60) {
    imageUrl = "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9"; // Desert
  } else if (humidity >= 80) {
    imageUrl = "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0"; // Rainy
  } else {
    imageUrl = "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b"; // Sunny/Cloudy
  }

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Card
        sx={{
          borderRadius: "16px",
          boxShadow: 6,
          overflow: "hidden",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255,255,255,0.8)",
        }}
      >
        <CardMedia
          component="img"
          height="160"
          image={imageUrl}
          alt={weather.description}
          sx={{ objectFit: "cover" }}
        />
        <CardContent sx={{ p: 3 }}>
          <Typography gutterBottom variant="h5" component="div" className="font-bold text-gray-800">
            {info.location}, {info.country}
          </Typography>
          <Typography variant="h3" component="div" className="font-extrabold text-blue-600 mb-2">
            {Math.round(temp)}°C
          </Typography>
          <Typography variant="body1" className="text-gray-600 mb-3 capitalize">
            {weather.description}
          </Typography>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <strong>Feels Like:</strong> {info.feels_like}°C
            </div>
            <div>
              <strong>Humidity:</strong> {humidity}%
            </div>
            <div>
              <strong>Pressure:</strong> {info.pressure} hPa
            </div>
            <div>
              <strong>Weather:</strong> {weather.main}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Info;
