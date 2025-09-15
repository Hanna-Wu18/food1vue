<template>
  <div class="register">
    <h2>註冊會員</h2>
    <form @submit.prevent="register">
      <input v-model="name" placeholder="姓名" />
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="密碼" />
      <button type="submit">送出註冊</button>
    </form>
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const name = ref('');
const email = ref('');
const password = ref('');
const message = ref('');

const register = async () => {
  try {
    const res = await axios.post("http://localhost:3000/api/register", {
      name: name.value,
      email: email.value,
      password: password.value
    });
    message.value = res.data.message;
    name.value = '';
    email.value = '';
    password.value = '';
  } catch (err) {
    if (err.response) message.value = err.response.data.message;
    else message.value = '伺服器錯誤';
  }
}
</script>