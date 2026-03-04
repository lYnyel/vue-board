<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { auth, googleProvider } from '../firebase'
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'

const user = ref<any>(null)

const isDark = ref(false)

onMounted(() => {
  onAuthStateChanged(auth, (currentUser) => {
    user.value = currentUser
  })
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    isDark.value = true
    document.documentElement.setAttribute('data-theme', 'dark')
  }
})

const handleLogin = () => signInWithPopup(auth, googleProvider)
const handleLogout = () => signOut(auth)
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-top">
      <h2 class="logo">Vue dashboard</h2>
      <nav class="nav-menu">
        <router-link to="/" class="nav-btn" active-class="active"> Моя доска </router-link>
        <router-link to="/settings" class="nav-btn" active-class="active"> Настройки </router-link>
      </nav>
    </div>

    <div class="auth-section">
      <div v-if="user" class="user-profile">
        <img :src="user.photoURL" alt="avatar" class="avatar" />
        <div class="user-details">
          <span class="username">{{ user.displayName }}</span>
          <button @click="handleLogout" class="logout-link">Выйти</button>
        </div>
      </div>
      <button v-else @click="handleLogin" class="login-btn">Войти через Google</button>
    </div>
  </aside>
</template>
<style scoped>
.sidebar {
  width: 250px;
  background: var(--board-bg);
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 25px 15px;
  height: 95vh;
  position: sticky;
  top: 0;
}

.logo {
  color: var(--header-text);
  margin-bottom: 40px;
  padding-left: 10px;
}

.nav-btn {
  display: flex;
  width: 90%;
  padding: 12px 15px;
  margin-bottom: 5px;
  border: none;
  background: transparent;
  color: var(--text-color);
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  transition: all 0.2s;
}

.nav-btn:hover {
  background: rgba(0, 0, 0, 0.05);
}
.nav-btn.active {
  background: #31755b;
  color: white;
}

.auth-section {
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  padding-top: 20px;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.user-details {
  display: flex;
  flex-direction: column;
}

.username {
  font-size: 14px;
  font-weight: bold;
  color: var(--header-text);
}

.logout-link {
  background: none;
  border: none;
  color: #e74c3c;
  padding: 0;
  text-align: left;
  font-size: 12px;
  cursor: pointer;
}

.login-btn {
  width: 100%;
  padding: 12px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
