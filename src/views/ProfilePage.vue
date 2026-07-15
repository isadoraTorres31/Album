<template>
  <ion-page>
    <AppHeader />
    <ion-content fullscreen>
      <ion-grid class="page-content">
        <ion-row class="ion-justify-content-center">
          <ion-col size="12" size-md="8">
            <ion-card>
              <ion-card-header>
                <ion-card-title>Perfil</ion-card-title>
                <ion-card-subtitle>Gerencie seus dados e confira seu progresso.</ion-card-subtitle>
              </ion-card-header>
              <ion-card-content>
                <ion-item>
                  <ion-label position="stacked">Nome</ion-label>
                  <ion-input :value="currentUser?.name" readonly />
                </ion-item>
                <ion-item>
                  <ion-label position="stacked">E-mail</ion-label>
                  <ion-input :value="currentUser?.email" readonly />
                </ion-item>
                <ion-item>
                  <ion-label position="stacked">Figurinhas coletadas</ion-label>
                  <ion-input :value="currentUser ? currentUser.collection.length : 0" readonly />
                </ion-item>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonInput, IonItem, IonLabel, IonPage, IonRow } from '@ionic/vue'
import AppHeader from '@/components/AppHeader.vue'
import { useAuth } from '@/composables/useAuth'

const { currentUser } = useAuth()
</script>

<style scoped>
.page-content {
  padding: 1rem;
}
</style>
