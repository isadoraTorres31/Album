<template>
  <ion-page>
    <AppHeader />
    <ion-content fullscreen>
      <ion-grid class="page-content">
        <ion-row class="summary-row">
          <ion-col size="12" size-md="6">
            <ion-card>
              <ion-card-header>
                <ion-card-title>Total de figurinhas</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p class="summary-number">{{ totalCards }}</p>
                <p>Explore todas as seleções e amplia sua coleção.</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-card>
              <ion-card-header>
                <ion-card-title>Coletadas</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p class="summary-number">{{ collectedCount }}</p>
                <p>Figurinhas já adicionadas à sua coleção.</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <ion-row class="ion-align-items-center ion-justify-content-between filter-row">
          <ion-col size="12" size-md="4">
            <ion-searchbar v-model:value="searchQuery" placeholder="Buscar por nome ou seleção" />
          </ion-col>
          <ion-col size="12" size-md="2">
            <ion-select v-model:value="selectedTeam" placeholder="Seleção">
              <ion-select-option value="">Todas</ion-select-option>
              <ion-select-option v-for="team in teams" :key="team" :value="team">{{ team }}</ion-select-option>
            </ion-select>
          </ion-col>
          <ion-col size="12" size-md="2">
            <ion-select v-model:value="selectedRarity" placeholder="Raridade">
              <ion-select-option value="">Todas</ion-select-option>
              <ion-select-option v-for="rarity in rarities" :key="rarity" :value="rarity">{{ rarity }}</ion-select-option>
            </ion-select>
          </ion-col>
          <ion-col size="12" size-md="2">
            <ion-select v-model:value="selectedPosition" placeholder="Posição">
              <ion-select-option value="">Todas</ion-select-option>
              <ion-select-option v-for="position in positions" :key="position" :value="position">{{ position }}</ion-select-option>
            </ion-select>
          </ion-col>
          <ion-col size="12" size-md="2" class="clear-filter-col">
            <ion-button expand="block" fill="outline" @click="clearFilters">Limpar</ion-button>
          </ion-col>
        </ion-row>

        <template v-if="groupedStickers.length">
          <ion-row v-for="group in groupedStickers" :key="group.team" class="group-row">
            <ion-col size="12">
              <ion-card class="group-card">
                <ion-card-header>
                  <ion-card-title>{{ group.team }}</ion-card-title>
                  <ion-card-subtitle>{{ group.stickers.length }} figurinhas</ion-card-subtitle>
                </ion-card-header>
              </ion-card>
            </ion-col>

            <ion-col size="12" size-md="6" size-lg="4" v-for="sticker in group.stickers" :key="sticker.id">
              <StickerCard
                :sticker="sticker"
                :collected="currentCollection.includes(sticker.id)"
                @toggle="handleToggleSticker"
              />
            </ion-col>
          </ion-row>
        </template>

        <div v-else class="empty-state">
          <ion-text color="medium">Nenhuma figurinha encontrada com os filtros atuais.</ion-text>
        </div>
      </ion-grid>
      <ion-toast
        :is-open="showToast"
        :message="toastMessage"
        :color="toastColor"
        duration="1500"
        @did-dismiss="showToast = false"
      />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonCol, IonContent, IonGrid, IonPage, IonRow, IonSearchbar, IonSelect, IonSelectOption, IonToast } from '@ionic/vue'
import AppHeader from '@/components/AppHeader.vue'
import StickerCard from '@/components/StickerCard.vue'
import { useAlbum } from '@/composables/useAlbum'
import { useAuth } from '@/composables/useAuth'

const { searchQuery, selectedTeam, selectedRarity, selectedPosition, teams, rarities, positions, groupedStickers, toggleStickerCollected, clearFilters, stickers } = useAlbum()
const { currentUser } = useAuth()
const showToast = ref(false)
const toastMessage = ref('')
const toastColor = ref<'success' | 'danger' | 'medium'>('success')

function handleToggleSticker(stickerId: string) {
  toggleStickerCollected(stickerId)
  const collected = currentUser.value?.collection.includes(stickerId)
  toastMessage.value = collected ? 'Figurinha coletada!' : 'Figurinha removida da coleção.'
  toastColor.value = collected ? 'success' : 'medium'
  showToast.value = true
}

const currentCollection = computed(() => currentUser.value?.collection ?? [])
const totalCards = computed(() => stickers.value.length)
const collectedCount = computed(() => currentCollection.value.length)
</script>

<style scoped>
.page-content {
  padding: 1rem;
}
.summary-row {
  gap: 1rem;
  margin-bottom: 1rem;
}
.summary-number {
  font-size: 2rem;
  font-weight: 700;
  margin: 0.5rem 0;
}
.filter-row {
  margin-bottom: 1rem;
}
.clear-filter-col {
  display: flex;
  align-items: center;
}
.group-card {
  margin-bottom: 1rem;
}
.empty-state {
  display: flex;
  justify-content: center;
  padding: 2rem 0;
}
</style>
