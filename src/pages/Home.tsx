import React, { useEffect, useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from "@ionic/react";

const API_KEY = "f47b4e6ad2b4c5bb8ebe11ae8aef485a";
const cities = ["Helsinki", "Turku", "Tampere", "Oulu", "Rovaniemi", "Jyväskylä"];

interface Weather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

interface Main {
  temp: number;
}

interface CityWeather {
  name: string;
  weather: Weather[];
  main: Main;
}

const Home: React.FC = () => {
  const [weatherData, setWeatherData] = useState<CityWeather[]>([]);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const promises = cities.map((city) =>
          fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
          ).then((res) => res.json())
        );
        const results: CityWeather[] = await Promise.all(promises);
        setWeatherData(results);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    fetchWeather();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Home</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Welcome to WeatherApp 🌦️</h2>
        <p>
          This app lets you check the weather for any city in the world.  
          Below you can see the current weather in six Finnish cities:
        </p>

        <IonGrid>
          <IonRow>
            {weatherData.map((city, index) => (
              <IonCol size="6" key={index}>
                <IonCard>
                  <IonCardHeader>
                    <IonCardTitle>{city.name}</IonCardTitle>
                  </IonCardHeader>
                  <IonCardContent>
                    {city.weather && (
                      <>
                        <img
                          src={`https://openweathermap.org/img/wn/${city.weather[0]?.icon}@2x.png`}
                          alt={city.weather[0]?.description}
                          style={{ width: "80px", height: "80px" }}
                        />
                        <p>{city.main?.temp} °C</p>
                        <p>{city.weather[0]?.description}</p>
                      </>
                    )}
                  </IonCardContent>
                </IonCard>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Home;
