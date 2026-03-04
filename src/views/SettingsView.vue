<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { auth } from '../firebase'
import { updateProfile } from 'firebase/auth'

const user = auth.currentUser
const displayName = ref(user?.displayName || '')
const status = ref('')

// Логика темы
const isDark = ref(localStorage.getItem('theme') === 'dark')

const toggleTheme = () => {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('theme', theme)
}

const saveProfile = async () => {
  if (user) {
    try {
      await updateProfile(user, { displayName: displayName.value })
      status.value = 'Профиль обновлен!'
      setTimeout(() => (status.value = ''), 3000)
    } catch (e) {
      status.value = 'Ошибка при сохранении'
    }
  }
}
</script>

<template>
  <div class="settings-page">
    <h2>Настройки</h2>

    <section class="settings-section">
      <h3>Профиль</h3>
      <div class="settings-group">
        <label>Ваше имя</label>
        <input v-model="displayName" type="text" />
      </div>
      <button @click="saveProfile" class="save-btn">Сохранить имя</button>
      <p v-if="status" class="status-msg">{{ status }}</p>
    </section>

    <hr />

    <section class="settings-section">
      <h3>Внешний вид</h3>
      <div class="theme-switch-row">
        <span>Темная тема</span>
        <button @click="toggleTheme" class="toggle-btn" :class="{ active: isDark }">
          <div class="toggle-circle"></div>
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.settings-page {
  max-width: 600px;
}
.settings-section {
  margin: 30px 0;
}
hr {
  border: 0;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  margin: 30px 0;
}
.theme-switch-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: var(--board-bg);
  border-radius: 10px;
}
.toggle-btn {
  width: 50px;
  height: 26px;
  border-radius: 13px;
  border: none;
  background: #bdc3c7;
  position: relative;
  cursor: pointer;
  transition: background 0.3s;
}
.toggle-btn.active {
  background: #31755b;
}

.toggle-circle {
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: 3px;
  transition: transform 0.3s;
}
.active .toggle-circle {
  transform: translateX(24px);
}
.settings-group {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
}
.settings-group label {
  margin-bottom: 8px;
  font-weight: bold;
}
input {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  background: var(--card-bg);
  color: var(--text-color);
}
.save-btn {
  padding: 10px 20px;
  background: #31755b;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.status-msg {
  color: #31755b;
  margin-top: 10px;
}
</style>
