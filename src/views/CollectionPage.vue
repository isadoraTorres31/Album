<template>
  <ion-page>
    <AppHeader />
    <ion-content fullscreen>
      <ion-grid class="page-content">
        <ion-row>
          <ion-col size="12">
            <ion-card>
              <ion-card-header>
                <ion-card-title>Minha coleção</ion-card-title>
                <ion-card-subtitle>Figurinhas salvas e gerenciadas localmente.</ion-card-subtitle>
              </ion-card-header>
              <ion-card-content>
                <p>Você já colecionou <strong>{{ totalCollected }}</strong> figurinhas.</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12">
            <StickerList
              :stickers="collectedStickers"
              :collectionIds="currentCollection"
              @toggle="toggleStickerCollected"
            />
          </ion-col>
        </ion-row>

        <div v-if="collectedStickers.length === 0" class="empty-state">
          <ion-text color="medium">Sua coleção está vazia. Adicione novas figurinhas na página do álbum.</ion-text>
        </div>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonPage, IonRow, IonText } from '@ionic/vue'
import AppHeader from '@/components/AppHeader.vue'
import StickerList from '@/components/StickerList.vue'
import { useAlbum } from '@/composables/useAlbum'
import { useAuth } from '@/composables/useAuth'

const { collectedStickers, toggleStickerCollected } = useAlbum()
const { currentUser } = useAuth()
const totalCollected = computed(() => currentUser.value?.collection.length ?? 0)
const currentCollection = computed(() => currentUser.value?.collection ?? [])
</script>

<style scoped>
.page-content {
  padding: 1rem;
}
.empty-state {
  display: flex;
  justify-content: center;
  padding: 2rem 0;
}
</style>
