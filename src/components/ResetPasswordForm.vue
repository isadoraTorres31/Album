<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Recuperar senha</ion-card-title>
      <ion-card-subtitle>Receba um link para redefinir sua senha.</ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <ion-item>
        <ion-label position="stacked">E-mail</ion-label>
        <ion-input v-model:value="form.email" type="email" placeholder="seu@email.com" />
      </ion-item>
      <ion-text color="danger" v-if="errors.email" class="field-error">{{ errors.email }}</ion-text>

      <ion-button expand="block" class="ion-margin-top" @click="handleSubmit">Enviar link</ion-button>
      <ion-text color="danger" v-if="errorMessage" class="ion-text-center">{{ errorMessage }}</ion-text>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonInput, IonItem, IonLabel, IonText } from '@ionic/vue'

const emits = defineEmits<{
  (e: 'submit', payload: { email: string }): void
}>()

const form = reactive({
  email: ''
})

const errors = reactive({
  email: ''
})
const errorMessage = ref('')

const emailPattern = /^\S+@\S+\.\S+$/

function validate() {
  errors.email = !form.email
    ? 'E-mail obrigatório.'
    : !emailPattern.test(form.email)
      ? 'Formato de e-mail inválido.'
      : ''

  errorMessage.value = ''
  return !errors.email
}

function handleSubmit() {
  if (!validate()) {
    errorMessage.value = 'Corrija os erros antes de continuar.'
    return
  }

  emits('submit', {
    email: form.email
  })
}
</script>

<style scoped>
.field-error {
  display: block;
  margin: 0.5rem 0 0;
}
</style>
