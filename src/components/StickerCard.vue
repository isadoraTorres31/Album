<template>
  <ion-card class="sticker-card">
    <ion-img :src="sticker.photo" class="sticker-photo" />

    <div class="sticker-tag" :style="{ background: sticker.color }">
      <span>{{ sticker.team }}</span>
    </div>

    <ion-card-header>
      <ion-card-title>{{ sticker.name }}</ion-card-title>
      <ion-card-subtitle>{{ sticker.position }} • {{ sticker.rarity }}</ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <p>{{ sticker.description }}</p>
    </ion-card-content>

    <ion-footer>
      <ion-grid>
        <ion-row class="footer-row">
          <ion-col>
            <ion-chip :color="collected ? 'success' : 'medium'">
              <ion-label>{{ collected ? 'Coletada' : 'Não coletada' }}</ion-label>
            </ion-chip>
          </ion-col>
          <ion-col class="action-col">
            <ion-button expand="block" fill="outline" size="small" @click="toggleSticker">
              {{ collected ? 'Remover' : 'Colecionar' }}
            </ion-button>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-footer>
  </ion-card>
</template>

<script setup lang="ts">
import { defineEmits, defineProps } from 'vue'
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonChip, IonLabel, IonImg, IonFooter, IonGrid, IonRow, IonCol, IonButton } from '@ionic/vue'
import { type Sticker } from '@/data/stickers'

const props = defineProps<{
  sticker: Sticker
  collected: boolean
}>()

const emits = defineEmits<{
  (e: 'toggle', stickerId: string): void
}>()

function toggleSticker() {
  emits('toggle', props.sticker.id)
}
</script>

<style scoped>
.sticker-card {
  position: relative;
}

.sticker-photo {
  min-height: 180px;
  object-fit: cover;
  border-top-left-radius: 0.5rem;
  border-top-right-radius: 0.5rem;
}

.sticker-tag {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  padding: 0.4rem 0.75rem;
  color: #fff;
  font-weight: bold;
  border-bottom-left-radius: 0.5rem;
}

.footer-row {
  align-items: center;
}

.action-col {
  display: flex;
  justify-content: flex-end;
}
</style>
