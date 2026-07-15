<template>
  <ion-grid>
    <ion-row>
      <ion-col size="12" size-md="6" size-lg="4" v-for="sticker in stickers" :key="sticker.id">
        <StickerCard
          :sticker="sticker"
          :collected="collectionIds.includes(sticker.id)"
          @toggle="toggleSticker"
        />
      </ion-col>
    </ion-row>
  </ion-grid>

  <div v-if="stickers.length === 0" class="empty-state">
    <ion-text color="medium">Nenhuma figurinha encontrada com os filtros atuais.</ion-text>
  </div>
</template>

<script setup lang="ts">
import { defineEmits, defineProps } from 'vue'
import { type Sticker } from '@/data/stickers'
import StickerCard from './StickerCard.vue'

const props = defineProps<{
  stickers: Sticker[]
  collectionIds: string[]
}>()

const emits = defineEmits<{
  (e: 'toggle', stickerId: string): void
}>()

function toggleSticker(stickerId: string) {
  emits('toggle', stickerId)
}
</script>

<style scoped>
.empty-state {
  display: flex;
  justify-content: center;
  padding: 2rem 0;
}
</style>
