<template>
  <ion-page>
    <AppHeader />
    <ion-content class="page-content" fullscreen>
      <ion-grid>
        <ion-row class="ion-justify-content-center ion-align-items-center">
          <ion-col size="12" size-md="8" size-lg="6">
            <RegisterForm @submit="handleRegister" />
            <div class="links">
              <ion-button fill="clear" size="small" router-link="/login">Já tenho conta</ion-button>
            </div>
            <ion-text color="danger" v-if="errorMessage">{{ errorMessage }}</ion-text>
            <ion-toast
              :is-open="showToast"
              :message="toastMessage"
              :color="toastColor"
              duration="2000"
              @did-dismiss="showToast = false"
            />
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { IonButton, IonCol, IonContent, IonGrid, IonPage, IonRow, IonText, IonToast } from '@ionic/vue'
import { useAuth } from '@/composables/useAuth'
import AppHeader from '@/components/AppHeader.vue'
import RegisterForm from '@/components/RegisterForm.vue'

const router = useRouter()
const { register } = useAuth()
const errorMessage = ref('')
const showToast = ref(false)
const toastMessage = ref('')
const toastColor = ref<'success' | 'danger'>('success')

function handleRegister(payload: { name: string; email: string; password: string }) {
  const success = register(payload.name, payload.email, payload.password)

  if (!success) {
    errorMessage.value = 'Já existe um usuário com esse e-mail.'
    toastMessage.value = 'Já existe um usuário com esse e-mail.'
    toastColor.value = 'danger'
    showToast.value = true
    return
  }

  toastMessage.value = 'Conta criada com sucesso!'
  toastColor.value = 'success'
  showToast.value = true
  setTimeout(() => router.push('/album'), 700)
}
</script>

<style scoped>
.page-content {
  --padding-top: 1rem;
}
.links {
  display: flex;
  justify-content: flex-end;
  margin-top: 1rem;
}
</style>
