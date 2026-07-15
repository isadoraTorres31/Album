<!-- src/components/TabsLayout.vue -->
<template>
  <ion-tabs>
    <!-- O router-outlet é obrigatório aqui dentro para renderizar as páginas filhas -->
    <ion-router-outlet></ion-router-outlet>
    
    <!-- Barra inferior onde ficam os botões das abas -->
    <ion-tab-bar slot="bottom">
      
      <!-- Botão da Primeira Aba (Álbum) -->
      <ion-tab-button tab="tab1" href="/tabs/home/album">
        <ion-icon :icon="bookOutline" />
        <ion-label>Álbum</ion-label>
      </ion-tab-button>

      <!-- Botão da Segunda Aba (Se houver, ex: Perfil ou Trocas) -->
      <ion-tab-button tab="tab2" href="/tabs/home/profile">
        <ion-icon :icon="personOutline" />
        <ion-label>Perfil</ion-label>
      </ion-tab-button>

      <!-- NOVO BOTÃO: Aba de Conquistas -->
      <ion-tab-button tab="conquistas" href="/tabs/home/conquistas">
        <ion-icon :icon="trophyOutline" />
        <ion-label>Conquistas</ion-label>
      </ion-tab-button>

    </ion-tab-bar>
  </ion-tabs>
</template>

<script setup lang="typescript">
// Importação de todos os componentes necessários do Ionic
import { 
  IonTabs, 
  IonRouterOutlet, 
  IonTabBar, 
  IonTabButton, 
  IonIcon, 
  IonLabel 
} from '@ionic/vue';

// Importação dos desenhos dos ícones oficiais do Ionic
import { bookOutline, personOutline, trophyOutline } from 'ionicons/icons';
</script>

<style scoped>
/* Adicione estilos personalizados para as abas aqui, se necessário */
</style>
