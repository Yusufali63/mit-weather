
# MIT Weather

MIT Weather is a responsive multi-page weather application developed using React.

## Features

- Current weather information for 20 major cities.
- Temperature displayed in Celsius and Fahrenheit.
- Humidity, wind speed, feels-like temperature, and precipitation.
- Home, About, and Contact pages.
- Navigation using React Router.
- Temperature preference saved using Local Storage.
- Responsive design for different screen sizes.

## Technologies Used

- React
- Vite
- React Router DOM
- Axios
- Open-Meteo API
- HTML and CSS

## API Used

This project uses the Open-Meteo Forecast API to retrieve current weather information.

API documentation:
https://open-meteo.com/en/docs

No API key is required.

## Installation

First, install the project dependencies:

npm install

Start the development server:

npm run dev

Open the localhost URL provided by Vite in your browser.

## Project Structure

The src folder contains the main application files, pages, components, and Api.js file.

Api.js handles the weather API requests and contains the list of available cities.

## Local Storage

The application saves the selected temperature unit in browser Local Storage using the key:

mit-weather-unit

This allows the selected preference to remain saved after refreshing the browser.
