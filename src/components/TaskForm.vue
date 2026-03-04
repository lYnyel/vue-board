<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['add', 'close'])
const taskTitle = ref('')
const taskDueDate = ref('')

const submit = () => {
  if (taskTitle.value.trim()) {
    emit('add', { title: taskTitle.value, dueDate: taskDueDate.value })
    taskTitle.value = ''
    taskDueDate.value = ''
  }
}
</script>

<template>
  <div class="task-form">
    <input v-model="taskTitle" @keyup.enter="submit" placeholder="Что нужно сделать?" autofocus />
    <div class="date-input-group">
      <label for="due-date">Срок до:</label>
      <input id="due-date" type="date" v-model="taskDueDate" />
    </div>
    <div class="actions">
      <button @click="submit" class="confirm">ОК</button>
      <button @click="$emit('close')" class="cancel">Отмена</button>
    </div>
  </div>
</template>

<style scoped>
.task-form {
  background: white;
  padding: 10px;
  border-radius: 8px;
  margin-top: 10px;
}
input {
  width: 100%;
  border: 1px solid #ddd;
  padding: 8px;
  border-radius: 4px;
  box-sizing: border-box;
}
.actions {
  display: flex;
  gap: 5px;
  margin-top: 8px;
}
button {
  flex: 1;
  padding: 5px;
  cursor: pointer;
}
.confirm {
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 4px;
}
.cancel {
  background: #eee;
  border: none;
  border-radius: 4px;
}
.date-input-group {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.date-input-group label {
  font-size: 12px;
  color: #7f8c8d;
}
.date-input-group input {
  padding: 5px;
  font-size: 13px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
