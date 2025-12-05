<template>
  <div class="sign-up-form">
    <div class="text-center q-mb-lg">
      <q-icon name="person_add" size="64px" color="positive" />
      <h1 class="text-h4 text-weight-bold q-mt-md q-mb-sm">
        Forneça seus dados
      </h1>
      <p class="text-grey-7">
        Ou
        <a href="#" class="text-positive text-weight-medium">
          inscreva-se com o google
        </a>
      </p>
    </div>

    <q-form @submit="onSubmit" class="q-gutter-md">
      <div class="row q-col-gutter-md">
        <div class="col-12 col-sm-6">
          <q-input
            v-model="formData.firstName"
            label="Nome"
            filled
            :error="!!errors.firstName"
            :error-message="errors.firstName"
            :disable="loading"
          />
        </div>
        <div class="col-12 col-sm-6">
          <q-input
            v-model="formData.lastName"
            label="Sobrenome"
            filled
            :error="!!errors.lastName"
            :error-message="errors.lastName"
            :disable="loading"
          />
        </div>
      </div>

      <div class="row q-col-gutter-md">
        <div class="col-12 col-sm-6">
          <q-input
            v-model="formData.email"
            type="email"
            label="Endereço de e-mail"
            filled
            :error="!!errors.email"
            :error-message="errors.email"
            :disable="loading"
          />
        </div>
        <div class="col-12 col-sm-6">
          <q-input
            v-model="formData.phone"
            label="Telefone"
            filled
            mask="(##) #####-####"
            :error="!!errors.phone"
            :error-message="errors.phone"
            :disable="loading"
          />
        </div>
      </div>

      <div class="row q-col-gutter-md">
        <div class="col-12 col-sm-6">
          <q-input
            v-model="formData.password"
            :type="showPassword ? 'text' : 'password'"
            label="Senha"
            filled
            :error="!!errors.password"
            :error-message="errors.password"
            :disable="loading"
          >
            <template #append>
              <q-icon
                :name="showPassword ? 'visibility' : 'visibility_off'"
                class="cursor-pointer"
                @click="showPassword = !showPassword"
              />
            </template>
          </q-input>
        </div>
        <div class="col-12 col-sm-6">
          <q-input
            v-model="formData.confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            label="Confirme a senha"
            filled
            :error="!!errors.confirmPassword"
            :error-message="errors.confirmPassword"
            :disable="loading"
          >
            <template #append>
              <q-icon
                :name="showConfirmPassword ? 'visibility' : 'visibility_off'"
                class="cursor-pointer"
                @click="showConfirmPassword = !showConfirmPassword"
              />
            </template>
          </q-input>
        </div>
      </div>

      <q-checkbox
        v-model="formData.allowSponsors"
        label="Quero receber promoções de marketing e atualizações por e-mail."
        :disable="loading"
      />

      <q-btn
        type="submit"
        label="Inscrever-se"
        color="positive"
        class="full-width"
        :loading="loading"
        icon="person_add"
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
const showConfirmPassword = ref(false);

const errors = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
});

const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  allowSponsors: false
});

const validationSchema = yup.object({
  firstName: yup
    .string()
    .min(3, 'O nome precisa ter no mínimo 3 caracteres')
    .max(32, 'O nome pode ter no máximo 32 caracteres')
    .required('Campo obrigatório'),
  lastName: yup
    .string()
    .min(3, 'O sobrenome precisa ter no mínimo 3 caracteres')
    .max(32, 'O sobrenome pode ter no máximo 32 caracteres')
    .required('Campo obrigatório'),
  email: yup.string().email('Email inválido').required('Campo obrigatório'),
  phone: yup.string().required('Campo obrigatório'),
  password: yup
    .string()
    .min(8, 'A senha precisa ter no mínimo 8 caracteres')
    .required('Campo obrigatório'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Senhas não correspondem')
    .required('Campo obrigatório')
});

const onSubmit = async () => {
  // Clear previous errors
  Object.keys(errors).forEach((key) => {
    errors[key as keyof typeof errors] = '';
  });

  try {
    // Validate form
    await validationSchema.validate(formData, { abortEarly: false });

    loading.value = true;

    const result = await authStore.signUp({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      confirmPassword: formData.confirmPassword
    });

    loading.value = false;

    if (result.success) {
      $q.notify({
        type: 'positive',
        message: 'Cadastro realizado com sucesso!',
        position: 'top-right'
      });
    } else {
      $q.notify({
        type: 'negative',
        message: result.message || 'Falha no cadastro',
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
.sign-up-form {
  max-width: 600px;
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
