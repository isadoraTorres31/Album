<template>
  <ion-header translucent>
    <ion-toolbar>
      <ion-title>Álbum Digital da Copa</ion-title>
      <ion-buttons slot="end">
        <ion-button v-if="isAuthenticated" router-link="/album">Álbum</ion-button>
        <ion-button v-if="isAuthenticated" router-link="/collection">Minha Coleção</ion-button>
        <ion-button v-if="isAuthenticated" router-link="/profile">Perfil</ion-button>
        <ion-button v-if="isAuthenticated" @click="handleLogout">Sair</ion-button>
        <ion-button v-else router-link="/login">Entrar</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { IonButton, IonButtons, IonHeader, IonTitle, IonToolbar } from '@ionic/vue'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { isAuthenticated, logout } = useAuth()

function handleLogout() {
  logout()
  router.push('/login')
}
</script>
