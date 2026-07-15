<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Entrar</ion-card-title>
      <ion-card-subtitle>
        Use seu e-mail e senha para acessar o álbum.
      </ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <form @submit.prevent="handleSubmit">

        <ion-item>
          <ion-label position="stacked">E-mail</ion-label>
          <ion-input
            v-model="form.email"
            type="email"
            placeholder="seu@email.com"
            @blur="validateEmail"
          />
        </ion-item>

        <ion-text color="danger" v-if="errors.email" class="field-error">
          {{ errors.email }}
        </ion-text>

        <ion-item class="ion-margin-top">
          <ion-label position="stacked">Senha</ion-label>
          <ion-input
            v-model="form.password"
            type="password"
            placeholder="********"
            @blur="validatePassword"
          />
        </ion-item>

        <ion-text color="danger" v-if="errors.password" class="field-error">
          {{ errors.password }}
        </ion-text>

        <ion-button
          expand="block"
          type="submit"
          class="ion-margin-top"
        >
          Entrar
        </ion-button>

        <ion-text
          color="danger"
          v-if="errorMessage"
          class="ion-text-center ion-margin-top"
        >
          {{ errorMessage }}
        </ion-text>

        <div class="links">
          <router-link to="/reset-password">
            Esqueci minha senha
          </router-link>

          <span class="separator">|</span>

          <router-link to="/register">
            Criar conta
          </router-link>
        </div>

      </form>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonInput,
  IonItem,
  IonLabel,
  IonText,
  toastController,
} from "@ionic/vue";

const emits = defineEmits<{
  (e: "submit", payload: { email: string; password: string }): void;
}>();

const form = reactive({
  email: "",
  password: "",
});

const errors = reactive({
  email: "",
  password: "",
});

const errorMessage = ref("");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail() {
  if (!form.email) {
    errors.email = "E-mail é obrigatório.";
  } else if (!emailPattern.test(form.email)) {
    errors.email = "E-mail inválido.";
  } else {
    errors.email = "";
  }
}

function validatePassword() {
  if (!form.password) {
    errors.password = "Senha é obrigatória.";
  } else {
    errors.password = "";
  }
}

function validate() {
  validateEmail();
  validatePassword();

  return !errors.email && !errors.password;
}

async function showToast(message: string, color: string) {
  const toast = await toastController.create({
    message,
    duration: 2000,
    position: "bottom",
    color,
  });

  await toast.present();
}

async function handleSubmit() {
  if (!validate()) {
    errorMessage.value = "Preencha os campos corretamente.";

    await showToast(
      "Verifique os campos obrigatórios.",
      "danger"
    );

    return;
  }

  errorMessage.value = "";

  await showToast(
    "Dados enviados com sucesso!",
    "success"
  );

  emits("submit", {
    email: form.email,
    password: form.password,
  });
}
</script>

<style scoped>
.field-error {
  display: block;
  margin: 6px 0 12px;
  font-size: 13px;
}

.links {
  text-align: center;
  margin-top: 20px;
}

.links a {
  text-decoration: none;
  margin: 0 6px;
}

.links a:hover {
  text-decoration: underline;
}

.separator {
  margin: 0 4px;
  color: #999;
}
</style>