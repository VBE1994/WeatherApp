import React from "react";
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
  IonButton,
  IonIcon
} from "@ionic/react";
import { cloudOutline, linkOutline, informationCircleOutline } from "ionicons/icons";

const About: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>About</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>ℹ️ About WeatherApp</h2>
        <p>
          WeatherApp is a simple mobile app built with <b>Ionic React</b> that lets you check
          real-time weather for any city in the world.
        </p>

        {/* App Info Card */}
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={informationCircleOutline} /> Application Info
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>🌍 Developed as part of Labwork-3 project.</p>
            <p>⚡ Built with Ionic React + TypeScript.</p>
            <p>📡 Uses OpenWeatherMap API for weather data.</p>
          </IonCardContent>
        </IonCard>

        {/* API Card */}
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={cloudOutline} /> Weather Data Source
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>
              All weather data is provided by the{" "}
              <b>OpenWeatherMap API</b>. You can explore the API and try it yourself.
            </p>
            <IonButton
              expand="block"
              color="secondary"
              href="https://openweathermap.org/api"
              target="_blank"
            >
              <IonIcon slot="start" icon={linkOutline} />
              Visit OpenWeather API
            </IonButton>
          </IonCardContent>
        </IonCard>

        {/* Developer Card */}
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>👨‍💻 Developer</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>This app was created as part of the Mobile App Development course.</p>
            <p>
              You can find the source code and contribute via{" "}
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>.
            </p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default About;
