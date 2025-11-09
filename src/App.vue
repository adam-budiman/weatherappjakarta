<template>
  <IonApp>
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonTitle>Prakiraan Cuaca Jakarta</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Prakiraan Cuaca Jakarta</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div class="container">
          <WeatherList />
        </div>
      </IonContent>
    </IonPage>
  </IonApp>
  
</template>

<script setup>
import { IonApp, IonContent, IonHeader, IonToolbar, IonTitle, IonPage } from '@ionic/vue'
import WeatherList from './components/WeatherList.vue'
</script>

<style scoped>
.container {
  max-width: 720px;
  margin: 0 auto;
  padding: 16px;
}
</style>
