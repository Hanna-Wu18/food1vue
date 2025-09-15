<template>
  <div class="login-container">
    <h2>Login</h2>

    <form @submit.prevent="handleLogin">
      <div>
        <label for="email">Email:</label>
        <input
          id="email"
          type="email"
          v-model="email"
          placeholder="Masukkan email"
          required
        />
      </div>

      <div>
        <label for="password">Password:</label>
        <input
          id="password"
          type="password"
          v-model="password"
          placeholder="Masukkan password"
          required
        />
      </div>

      <button type="submit">Login</button>
    </form>

    <p v-if="errorMessage" style="color: red">{{ errorMessage }}</p>
    <p v-if="successMessage" style="color: green">{{ successMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const successMessage = ref('')

const handleLogin = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const response = await axios.post('http://localhost:3000/api/auth/login', {
      email: email.value,
      password: password.value,
    })

    // contoh respon berhasil
    successMessage.value = `Login berhasil! Selamat datang, ${response.data.user?.name || 'User'}`
    console.log('Token:', response.data.token) // kalau backend kasih token

    // kalau mau redirect setelah login:
    // window.location.href = '/menu'
  } catch (error: any) {
    errorMessage.value =
      error.response?.data?.message || 'Login gagal, periksa email/password'
  }
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 10px;
}

.login-container input {
  display: block;
  width: 100%;
  margin: 8px 0;
  padding: 8px;
}
</style>