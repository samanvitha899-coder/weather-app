
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
console.log("API key loaded:", Boolean(API_KEY));
console.log("Environment variables:", import.meta.env);

console.log("API key loaded:", !!API_KEY);
console.log("API key length:", API_KEY?.length);
export const getCurrentWeather = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

if (!response.ok) {
  const errorData = await response.json();
  throw new Error(errorData.message || "Weather API error");
}

  return await response.json();
};

// 5-Day Forecast API
export const getForecast = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch forecast");
  }

  return await response.json();
};
