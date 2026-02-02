
window.addEventListener('DOMContentLoaded',  function(){
    if (!navigator.geolocation) {
        console.log("Geolocation is not supported by this browser");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            await getWeather(lat,lon);
        },
        (error) => {
            console.error("Location error:", error.message);
        });
});


async function getWeather(lat, lon)
{
    const weath = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=Asia/Karachi`
            );
    const data = await weath.json();

    const weather = data.current_weather;
    const weatherText = getWeatherText(weather.weathercode);

    const loc = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
    const loc_data = await loc.json();
    console.log(loc_data);

    document.getElementById("location").innerText =
      `📍${loc_data.city}, ${loc_data.countryName}`;

    document.getElementById("temp").innerHTML =
      `<span id="red">🌡</span> Temperature: ${weather.temperature} °C`;

    document.getElementById("wind-speed").innerText =
      `💨 Wind Speed: ${weather.windspeed} km/h`;

    document.getElementById("wind-dir").innerText =
      `🧭 Wind Direction: ${degToCompass(weather.winddirection)}`;

    document.getElementById("condition").innerText =
      `☁ Condition: ${weatherText}`;

    document.getElementById("time").innerText =
      `🕒 Updated: ${formatPKTTime(weather.time)}`;

    return data;
}


function getWeatherText(code) {
  const codes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    61: "Light rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Snow fall",
    80: "Rain showers"
  };

  return codes[code] || "Unknown weather";
}


function formatPKTTime(isoTime) {
  const date = new Date(isoTime);

  return date.toLocaleString("en-PK", {
    timeZone: "Asia/Karachi",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}


function degToCompass(deg) {
  const directions = [
    "North",
    "North-Northeast",
    "Northeast",
    "East-Northeast",
    "East",
    "East-Southeast",
    "Southeast",
    "South-Southeast",
    "South",
    "South-Southwest",
    "Southwest",
    "West-Southwest",
    "West",
    "West-Northwest",
    "Northwest",
    "North-Northwest"
    ];


  const index = Math.floor((deg / 22.5) + 0.5) % 16;
  return directions[index];
}
