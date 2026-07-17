# 🌦️ WeatherHub

A modern, responsive weather dashboard built with **Next.js**, **TypeScript**, and **Tailwind CSS**. WeatherHub provides real-time weather information, hourly and 5-day forecasts, air quality data, and a clean, animated user interface.

> **Live Demo:** https://your-vercel-url.vercel.app
> **GitHub Repository:** https://github.com/your-username/weatherhub

---

## ✨ Features

* 🌍 Search weather by city
* 📍 Automatic current location detection
* 🌡️ Real-time weather information
* ⏰ 24-hour forecast
* 📅 5-day weather forecast
* 🌬️ Air Quality Index (AQI)
* 💧 Weather highlights

  * Humidity
  * Wind Speed
  * Pressure
  * Visibility
  * Feels Like Temperature
  * Cloud Coverage
* 🌅 Sunrise & Sunset information
* ⭐ Favorite Cities
* 🎨 Dynamic weather-based backgrounds
* ✨ Smooth animations with Framer Motion
* 📱 Fully responsive design
* ⚡ Fast performance with Next.js

---

## 🛠️ Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS

### Libraries

* Axios
* Framer Motion
* Lucide React

### API

* OpenWeather API

---

## 📸 Screenshots

### Home Dashboard

> Add screenshot here

```
public/screenshots/home.png
```

---

### Weather Details

> Add screenshot here

```
public/screenshots/details.png
```

---

### Mobile View

> Add screenshot here

```
public/screenshots/mobile.png
```

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/weatherhub.git
```

### Navigate into the project

```bash
cd weatherhub
```

### Install dependencies

```bash
npm install
```

### Create an environment file

Create a file named:

```
.env.local
```

Add your OpenWeather API key:

```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=YOUR_API_KEY
```

### Run the development server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## 📂 Project Structure

```
weatherhub
│
├── app
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components
│   ├── AirQuality.tsx
│   ├── FavoriteCities.tsx
│   ├── Forecast.tsx
│   ├── Highlights.tsx
│   ├── HourlyForecast.tsx
│   ├── Loader.tsx
│   ├── Navbar.tsx
│   ├── SearchBar.tsx
│   ├── SunCard.tsx
│   └── WeatherCard.tsx
│
├── hooks
│   ├── useFavorites.ts
│   └── useWeather.ts
│
├── lib
│   └── weather.ts
│
├── types
│   └── weather.ts
│
├── utils
│   └── weatherBackground.ts
│
├── public
│
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🌐 API Reference

This project uses the **OpenWeather API** for:

* Current Weather
* 5-Day Forecast
* Air Quality Index (AQI)

Get your free API key from:

https://openweathermap.org/api

---

## 🎯 Future Improvements

* Dark / Light Mode
* Weather Maps
* PWA Support
* Multi-language Support
* Weather Alerts
* Temperature Charts
* Unit Conversion (°C / °F)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

If you'd like to improve this project, feel free to fork the repository and submit a pull request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Your Name**

GitHub: https://github.com/hasan1470

Portfolio: https://gocloudex.com

---

⭐ If you found this project helpful, consider giving it a **Star** on GitHub!
