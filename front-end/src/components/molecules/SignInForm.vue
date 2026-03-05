<template>
  <div class="sign-in-form">
    <div class="text-center q-mb-lg">
      <q-icon name="store" size="64px" color="positive" />
      <h1 class="text-h4 text-weight-bold q-mt-md q-mb-sm">
        Entre com seus dados
      </h1>
      <p class="text-grey-7">
        Ou
        <a href="#" class="text-positive text-weight-medium">
          entre com google
        </a>
      </p>
    </div>

    <q-form @submit="onSubmit" class="q-gutter-md">
      <q-input
        v-model="formData.email"
        type="email"
        label="E-mail"
        filled
        :error="!!errors.email"
        :error-message="errors.email"
        :disable="loading"
      >
        <template #prepend>
          <q-icon name="mail" />
        </template>
      </q-input>

      <q-input
        v-model="formData.password"
        :type="showPassword ? 'text' : 'password'"
        label="Senha"
        filled
        :error="!!errors.password"
        :error-message="errors.password"
        :disable="loading"
      >
        <template #prepend>
          <q-icon name="lock" />
        </template>
        <template #append>
          <q-icon
            :name="showPassword ? 'visibility' : 'visibility_off'"
            class="cursor-pointer"
            @click="showPassword = !showPassword"
          />
        </template>
      </q-input>

      <div class="row items-center justify-between">
        <q-checkbox
          v-model="formData.rememberMe"
          label="Lembrar dados"
          :disable="loading"
        />
        <a href="#" class="text-positive text-weight-medium">
          Esqueceu sua senha?
        </a>
      </div>

      <q-btn
        type="submit"
        label="Entrar"
        color="positive"
        class="full-width"
        :loading="loading"
        icon="lock_open"
      />
    </q-form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useQuasar } from 'quasar';
import * as yup from 'yup';

const authStore = useAuthStore();
const $q = useQuasar();

const loading = ref(false);
const showPassword = ref(false);
const errors = reactive({
  email: '',
  password: ''
});

const formData = reactive({
  email: '',
  password: '',
  rememberMe: false
});

const validationSchema = yup.object({
  email: yup.string().email('Email inválido').required('Campo obrigatório'),
  password: yup
    .string()
    .min(8, 'A senha precisa ter no mínimo 8 caracteres')
    .required('Campo obrigatório')
});

const onSubmit = async () => {
  // Clear previous errors
  errors.email = '';
  errors.password = '';

  try {
    // Validate form
    await validationSchema.validate(formData, { abortEarly: false });

    loading.value = true;

    const result = await authStore.login({
      email: formData.email,
      password: formData.password
    });

    loading.value = false;

    if (result.success) {
      $q.notify({
        type: 'positive',
        message: 'Login realizado com sucesso!',
        position: 'top-right'
      });
    } else {
      $q.notify({
        type: 'negative',
        message: result.message || 'Falha no login',
        position: 'top-right'
      });
    }
  } catch (err: any) {
    loading.value = false;
    if (err.inner) {
      err.inner.forEach((error: any) => {
        errors[error.path as keyof typeof errors] = error.message;
      });
    }
  }
};
</script>

<style scoped lang="scss">
.sign-in-form {
  max-width: 400px;
  margin: 0 auto;
  padding: 24px;
}

a {
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}
</style>
