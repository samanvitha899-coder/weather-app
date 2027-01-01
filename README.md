# SkyCast - Weather Dashboard

## Project Overview

SkyCast is a modern and responsive weather dashboard developed using React.js. It provides real-time weather information for different cities using the OpenWeatherMap API. The application features a clean, dark-themed interface that helps users easily check current weather conditions and forecasts.

## Project Objectives

- Display real-time weather information.
- Provide weather details for different cities.
- Show weather conditions using icons.
- Display hourly weather forecasts.
- Maintain recent search history.
- Develop a responsive and user-friendly interface.

## Features

- **City Search:** Search for weather information by entering a city name.
- **Current Weather:** View current temperature and weather conditions.
- **Weather Details:** Display useful weather information.
- **Weather Icons:** Visual representation of weather conditions.
- **Hourly Forecast:** View upcoming hourly weather information.
- **Recent Searches:** Access previously searched cities.
- **Responsive Design:** User-friendly interface across different screen sizes.
- **Dark Dashboard:** Modern dark-themed user interface.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- OpenWeatherMap API
- Fetch API
- Vite
- Git and GitHub

## Project Structure

```text
weather-app/
│
├── public/
│
├── screenshots/
│   ├── dashboard.png
│   ├── recentsearch.png
│   └── hourly.png
│
├── src/
│   ├── components/
│   │   ├── WeatherCard.jsx
│   │   ├── HourlyForecast.jsx
│   │   └── [Other component files]
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Folder Description

- **public:** Stores static assets.
- **screenshots:** Contains project screenshots.
- **src:** Contains the main React application code.
- **components:** Contains reusable React components.
- **App.jsx:** Main application component.
- **App.css:** Application styling.
- **index.css:** Global styling.
- **main.jsx:** React application entry point.
- **package.json:** Contains project dependencies and scripts.
- **vite.config.js:** Vite configuration file.
- **README.md:** Project documentation.

## API Integration

SkyCast uses the OpenWeatherMap API to retrieve real-time weather information.

**API Provider:** https://openweathermap.org/api

The Fetch API is used to send requests and retrieve weather data from the API.

## Project Screenshots

### 1. Main Weather Dashboard

![SkyCast Dashboard](./screenshots/dashboard.png)

### 2. Recent Searches

![Recent Searches](./screenshots/recentsearch.png)

### 3. Hourly Forecast

![Hourly Forecast](./screenshots/hourly.png)

## Installation and Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/samanvitha899-coder/weather-app.git
```

### Step 2: Navigate to the Project Folder

```bash
cd weather-app
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure the API Key

Create a `.env` file in the project root directory and add your OpenWeatherMap API key.

```env
VITE_WEATHER_API_KEY=your_api_key
```

Replace `your_api_key` with your actual API key.

**Note:** Never upload your actual API key or `.env` file to GitHub.

### Step 5: Run the Application

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## Project Links

**GitHub Repository:**

https://github.com/samanvitha899-coder/weather-app

**Live Demo:**

[View SkyCast Weather Dashboard](ADD_YOUR_VERCEL_URL_HERE)

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing applications using React.js.
- Working with APIs and fetching data.
- Managing application state.
- Designing responsive user interfaces.
- Handling user input and search functionality.
- Using Git and GitHub for version control.
- Deploying React applications.

## Project Category

Frontend Web Development

## Conclusion

SkyCast demonstrates the practical implementation of React.js and API integration through a responsive weather dashboard. This project helped me improve my frontend development skills and understand how real-time data can be fetched and displayed in a web application.
