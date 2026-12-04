function About() {
  return (
    <div className="content-page">

      <h1>About MIT Weather</h1>

      <p>
        MIT Weather is a weather application developed using React.
        It allows users to check current weather information for
        different cities around the world.
      </p>

      <h2>Technologies Used</h2>

      <ul>
        <li><strong>React:</strong> Used to build the user interface.</li>
        <li><strong>React Router:</strong> Used for navigation between pages.</li>
        <li><strong>Axios:</strong> Used to fetch weather data from the API.</li>
        <li><strong>Open-Meteo API:</strong> Provides current weather information.</li>
        <li><strong>Local Storage:</strong> Saves the user's temperature preference.</li>
        <li><strong>CSS:</strong> Used to style the application and make it responsive.</li>
      </ul>

      <h2>Purpose of the Application</h2>

      <p>
        The main purpose of this project is to demonstrate the use of
        React, API integration, routing, and Local Storage in a
        practical web application.
      </p>

    </div>
  );
}

export default About;
