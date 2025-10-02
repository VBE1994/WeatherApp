import React from "react";
import {
  IonContent,
  IonItem,
  IonList,
  IonMenu,
  IonHeader,
  IonTitle,
  IonToolbar
} from "@ionic/react";

const Menu: React.FC = () => (
  <IonMenu contentId="main" type="overlay">
    <IonHeader>
      <IonToolbar color="primary">
        <IonTitle>Menu</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent>
      <IonList>
        <IonItem routerLink="/home" className="menu-link">Home</IonItem>
        <IonItem routerLink="/weather" className="menu-link">Weather</IonItem>
        <IonItem routerLink="/about" className="menu-link">About</IonItem>
      </IonList>
    </IonContent>
  </IonMenu>
);

export default Menu;
