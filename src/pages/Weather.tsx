import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonInput,
  IonButton
} from "@ionic/react";

const API_KEY = "f47b4e6ad2b4c5bb8ebe11ae8aef485a";

interface WeatherData {
  name: string;
  main: { temp: number };
  weather: { description: string; icon: string }[];
}

const Weather: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = () => {
    if (!city.trim()) {
      setError("Please enter a city!");
      return;
    }

    const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("City not found!");
        return res.json();
      })
      .then((data) => {
        setWeather(data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
        setWeather(null);
      });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Weather</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>Search Weather 🌍</h2>

        <IonInput
          placeholder="Enter city (e.g. London)"
          value={city}
          onIonChange={(e) => setCity(e.detail.value ?? "")}
          clearInput
        />

        <IonButton expand="block" onClick={fetchWeather} style={{ marginTop: "10px" }}>
          Get Weather
        </IonButton>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {weather && (
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>{weather.name}</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <h2>{weather.main.temp} °C</h2>
              <p>{weather.weather[0].description}</p>
              <img
                src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
            </IonCardContent>
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Weather;
