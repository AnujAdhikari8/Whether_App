
# Weather App

## Project Description

Weather App is a responsive multi-page web application developed using React. It allows users to check current weather information for different cities around the world. The application retrieves weather data using the Open-Meteo API and provides a simple and user-friendly interface.

## Features

- View current weather information.
- Select from five different cities.
- Display temperature, humidity, and wind speed.
- Switch between Celsius and Fahrenheit.
- Save temperature preferences using Local Storage.
- Navigate between Home, About, and Contact pages.
- Submit the Contact form.
- Responsive design for different screen sizes.

## Technologies Used

- React.js
- JavaScript
- React Router
- HTML5
- CSS3
- Open-Meteo API
- Local Storage
- Vite

## Project Structure

```text
weather-app/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── services/
│   │   └── weatherApi.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install the required dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

## Weather API

This project uses the Open-Meteo API to retrieve current weather information.

Website: https://open-meteo.com/

## Developer

Developed as a React web development assignment.

## API Configuration

This project uses the Open-Meteo API to retrieve current weather information for different cities around the world.

Open-Meteo was selected because it provides free weather data and does not require an API key. This makes it easy to integrate weather information into the application.

**API Provider:** Open-Meteo

**API Website:** https://open-meteo.com/

**API Key:** Not required.

**Environment Variables:** None required.

The application sends asynchronous requests to the Open-Meteo REST API using JavaScript's Fetch API. It retrieves temperature, humidity, weather conditions, and wind speed based on the selected city's latitude and longitude.
