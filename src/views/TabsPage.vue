<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>

      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="album" href="/tabs/album">
          <ion-icon :icon="albumsOutline" />
          <ion-label>Álbum</ion-label>
        </ion-tab-button>

        
        <ion-tab-button tab="profile" href="/tabs/profile">
          <ion-icon :icon="personOutline" />
          <ion-label>Perfil</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="collection" href="/tabs/conquistas">
          <ion-icon :icon="layersOutline" />
          <ion-label>Coletadas</ion-label>

        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/vue'
import { albumsOutline, layersOutline, personOutline } from 'ionicons/icons'
</script>

<style scoped>
/* small visual tweaks for tabs */
</style>
