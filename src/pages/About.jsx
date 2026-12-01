
function About() {
  return (
    <div className="about-page">
      <h1>About WeatherApp</h1>

      <p>
        WeatherApp is a responsive weather application
        developed using React. It allows users to check
        current weather information for different cities
        around the world.
      </p>

      <h2>Project Features</h2>

      <ul>
        <li>Displays current weather information.</li>
        <li>Supports five different global cities.</li>
        <li>Shows temperature, humidity, and wind speed.</li>
        <li>Allows users to switch between Celsius and Fahrenheit.</li>
        <li>Saves temperature preferences using Local Storage.</li>
        <li>Uses a weather API to retrieve live weather data.</li>
        <li>Provides responsive navigation between pages.</li>
      </ul>

      <h2>Technologies Used</h2>

      <ul>
        <li>React.js for building the user interface.</li>
        <li>React Router for page navigation.</li>
        <li>JavaScript for application functionality.</li>
        <li>Open-Meteo API for weather information.</li>
        <li>HTML and CSS for structure and styling.</li>
        <li>Local Storage for saving user preferences.</li>
      </ul>
    </div>
  );
}

export default About;
