<script setup lang="ts">
import TheSidebar from './components/TheSidebar.vue'
import { onMounted } from 'vue'

onMounted(() => {
  const savedTheme = localStorage.getItem('theme') || 'light'
  document.documentElement.setAttribute('data-theme', savedTheme)
})
</script>

<template>
  <div class="app-layout">
    <TheSidebar />
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>
<style>
.board {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  overflow-x: auto;
  padding-bottom: 20px;
}

.column {
  background: #e9e9e9;
  min-width: 300px;
  border-radius: 10px;
  padding: 15px;
  color: #333;
}
.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.drag-area {
  min-height: 50px;
}
.drag-area > span {
  display: block;
  min-height: 50px;
}
.main-content {
  flex: 1;
  padding: 20px;
  overflow-x: auto;
}
.kanban-container {
  padding: 20px;
  color: white;
}
body {
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s ease;
  margin: 0;
  font-family: sans-serif;
}
:root {
  --bg-color: #f4f7f9;
  --board-bg: #ebedf0;
  --card-bg: #ffffff;
  --text-color: #2c3e50;
  --header-text: #333;
}
[data-theme='dark'] {
  --bg-color: #1a1c23;
  --board-bg: #24262d;
  --card-bg: #2d303a;
  --text-color: #ececec;
  --header-text: #ffffff;
}

.v-enter-active,
.v-leave-active {
  transition: all 0.3s ease;
}
.v-enter-from,
.v-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
.flip-list-move {
  transition: transform 0.5s;
}
.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}

.add-btn {
  width: 100%;
  padding: 10px;
  background: transparent;
  border: 1px dashed #b2bec3;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 10px;
}

.add-btn:hover {
  background: #dfe6e9;
}

.count {
  background: #dfe6e9;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
}
.app-layout {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 260px;
  background: var(--board-bg);
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  padding: 20px;
  transition: all 0.3s ease;
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px;
  margin-bottom: 8px;
  border: none;
  background: transparent;
  color: var(--text-color);
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
}
.nav-btn:hover {
  background: rgba(0, 0, 0, 0.05);
}

.auth-section {
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}
</style>
