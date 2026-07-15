<template>
  <ion-page>
    <AppHeader />
    <ion-content class="page-content" fullscreen>
      <ion-grid>
        <ion-row class="ion-justify-content-center ion-align-items-center">
          <ion-col size="12" size-md="8" size-lg="6">
            <ResetPasswordForm @submit="handleReset" />
            <div class="links">
              <ion-button fill="clear" size="small" router-link="/login">Voltar ao login</ion-button>
            </div>
            <ion-text color="success" v-if="successMessage" class="confirmation-text">{{ successMessage }}</ion-text>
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
import { IonButton, IonCol, IonContent, IonGrid, IonPage, IonRow, IonText, IonToast } from '@ionic/vue'
import { useAuth } from '@/composables/useAuth'
import AppHeader from '@/components/AppHeader.vue'
import ResetPasswordForm from '@/components/ResetPasswordForm.vue'

const { sendResetLink } = useAuth()
const errorMessage = ref('')
const successMessage = ref('')
const showToast = ref(false)
const toastMessage = ref('')
const toastColor = ref<'success' | 'danger'>('success')

function handleReset(payload: { email: string }) {
  const success = sendResetLink(payload.email)

  if (!success) {
    errorMessage.value = 'E-mail não encontrado.'
    successMessage.value = ''
    toastMessage.value = 'E-mail não encontrado.'
    toastColor.value = 'danger'
    showToast.value = true
    return
  }

  errorMessage.value = ''
  successMessage.value = 'Link de redefinição enviado com sucesso. Verifique seu e-mail (simulado).'
  toastMessage.value = successMessage.value
  toastColor.value = 'success'
  showToast.value = true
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
.confirmation-text {
  display: block;
  margin-top: 1rem;
}
</style>
