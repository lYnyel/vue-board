<script setup lang="ts">
import type { Task } from '../types'
import { useBoardStore } from '../stores/board'
import { ref, computed } from 'vue'
const props = defineProps<{
  task: Task
}>()
const boardStore = useBoardStore()
const isEditing = ref(false)
const editedTitle = ref(props.task.title)

const isOverdue = computed(() => {
  if (!props.task.dueDate || props.task.status === 'done') return false
  const dueTime = new Date(props.task.dueDate).getTime()
  const todayTime = new Date().setHours(0, 0, 0, 0)

  return dueTime < todayTime
})
const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString()
}

const saveEdit = () => {
  if (editedTitle.value.trim() && editedTitle.value !== props.task.title) {
    boardStore.updateTask(props.task.id, { title: editedTitle.value })
  }
  isEditing.value = false
}
</script>
<template>
  <div class="task-card" :class="`priority-${task.priority}`" @dblclick="isEditing = true">
    <div class="card-dates">
      <div class="date-item created">
        <span>Создано: </span>
        {{ new Date(task.createdAt).toLocaleDateString() }}
      </div>
      <div v-if="task.dueDate" class="date-item due" :class="{ overdue: isOverdue }">
        <span>Срок: </span>
        {{ formatDate(task.dueDate) }}
      </div>
    </div>
    <div class="card-header">
      <input
        v-if="isEditing"
        v-model="editedTitle"
        @blur="saveEdit"
        @keyup.enter="saveEdit"
        class="edit-input"
        autofocus
      />
      <h4 v-else>{{ task.title }}</h4>

      <button class="delete-btn" @click.stop="boardStore.deleteTask(task.id)">&times;</button>
    </div>

    <p v-if="task.description">{{ task.description }}</p>

    <div class="card-footer">
      <span class="edit-hint" v-if="!isEditing">Двойной клик для правки</span>
    </div>
  </div>
</template>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.delete-btn {
  background: transparent;
  border: none;
  color: #bdc3c7;
  font-size: 20px;
  cursor: pointer;
  line-height: 1;
  padding: 0 5px;
  transition: color 0.2s;
}

.delete-btn:hover {
  color: #e74c3c;
}

.edit-input {
  width: 80%;
  border: 1px solid #3498db;
  border-radius: 4px;
  padding: 2px 5px;
  font-size: 16px;
  font-weight: bold;
}

.edit-hint {
  font-size: 10px;
  color: #bdc3c7;
  font-style: italic;
}
.card-dates {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11px;
  color: #95a5a6;
}
.date-item span {
  font-weight: bold;
  margin-right: 4px;
}
.due.overdue {
  color: #e74c3c;
  font-weight: bold;
}
</style>
