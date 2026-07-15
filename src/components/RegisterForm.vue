<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Cadastrar</ion-card-title>
      <ion-card-subtitle>Crie sua conta e comece a colecionar figurinhas.</ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <ion-item>
        <ion-label position="stacked">Nome completo</ion-label>
        <ion-input v-model="form.name" type="text" placeholder="Seu nome" />
      </ion-item>
      <ion-text color="danger" v-if="errors.name" class="field-error">{{ errors.name }}</ion-text>

      <ion-item>
        <ion-label position="stacked">E-mail</ion-label>
        <ion-input v-model="form.email" type="email" placeholder="seu@email.com" />
      </ion-item>
      <ion-text color="danger" v-if="errors.email" class="field-error">{{ errors.email }}</ion-text>

      <ion-item>
        <ion-label position="stacked">Senha</ion-label>
        <ion-input v-model="form.password" type="password" placeholder="********" />
      </ion-item>
      <ion-text color="danger" v-if="errors.password" class="field-error">{{ errors.password }}</ion-text>

      <ion-button expand="block" class="ion-margin-top" @click="handleSubmit">Criar conta</ion-button>
      <ion-text color="danger" v-if="errorMessage" class="ion-text-center">{{ errorMessage }}</ion-text>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonInput, IonItem, IonLabel, IonText } from '@ionic/vue'
import { defineEmits } from 'vue'

const emits = defineEmits<{
  (e: 'submit', payload: { name: string; email: string; password: string }): void
}>()

const form = reactive({
  name: '',
  email: '',
  password: ''
})

const errors = reactive({
  name: '',
  email: '',
  password: ''
})
const errorMessage = ref('')

const emailPattern = /^\S+@\S+\.\S+$/

function validate() {
  errors.name = !form.name.trim() ? 'Nome obrigatório.' : ''
  errors.email = !form.email
    ? 'E-mail obrigatório.'
    : !emailPattern.test(form.email)
      ? 'Formato de e-mail inválido.'
      : ''

  if (!form.password) {
    errors.password = 'Senha obrigatória.'
  } else if (form.password.length < 8) {
    errors.password = 'Senha fraca: use ao menos 8 caracteres.'
  } else if (!/[0-9]/.test(form.password)) {
    errors.password = 'Senha fraca: inclua ao menos um número.'
  } else if (!/[A-Z]/.test(form.password)) {
    errors.password = 'Senha fraca: inclua ao menos uma letra maiúscula.'
  } else {
    errors.password = ''
  }

  errorMessage.value = ''

  return !errors.name && !errors.email && !errors.password
}

function handleSubmit() {
  if (!validate()) {
    errorMessage.value = 'Corrija os erros antes de continuar.'
    return
  }

  emits('submit', {
    name: form.name,
    email: form.email,
    password: form.password
  })
}
</script>

<style scoped>
.field-error {
  display: block;
  margin: 0.5rem 0 0;
}
</style>
